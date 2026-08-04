import { clearMissingRows } from "@/features/campaign/store/campaignSlice";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import Papa from "papaparse";
import { useDispatch, useSelector } from "react-redux";

const MissingFieldCsv = ({ missingFieldRows, onClose }) => {
  const dispatch = useDispatch();
  const { requiredAdditionalFields } = useSelector((state) => state.campaign);

  if (!Array.isArray(missingFieldRows) || missingFieldRows.length === 0)
    return null;

  const csvHeaders = Object.keys(missingFieldRows[0]).filter(
    (key) => key !== "emptyFields" && key !== "rowIndex"
  );

  // ✅ Get ALL required fields dynamically — no excluded fields now
  const getRequiredFields = () => {
    if (!requiredAdditionalFields?.data) return [];
    return requiredAdditionalFields.data
      .filter((field) => field.isRequired)
      .map((field) => field.name);
  };

  const requiredFields = ["number", ...getRequiredFields()];

  // ✅ Arrange columns: required fields first, then remaining
  const orderedHeaders = [
    ...requiredFields.filter((field) => csvHeaders.includes(field)),
    ...csvHeaders.filter((field) => !requiredFields.includes(field)),
  ];

  const handleClose = () => {
    dispatch(clearMissingRows());
    onClose();
  };

  // ✅ Download only missing rows as CSV in correct column order
  const handleDownload = () => {
    const csvData = missingFieldRows.map((row) => {
      const orderedRow = {};
      orderedHeaders.forEach((field) => {
        orderedRow[field] = row[field] ?? ""; // Keep 0/false; empty only when null/undefined
      });
      return orderedRow;
    });

    const csv = Papa.unparse(csvData, {
      columns: orderedHeaders,
      escapeFormulae: true,
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "missing_required_fields.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    handleClose();
  };

  return (
    <Dialog
      open={!!missingFieldRows?.length}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <DialogContent className="max-w-md p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-foreground">
            Missing Required Fields
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-3">
          <p className="text-muted-foreground text-sm">
            The uploaded file contains {missingFieldRows.length} rows with
            missing required fields. Please download the CSV to view and correct
            them.
          </p>

          <div>
            <p className="text-sm text-muted-foreground font-medium">
              Required fields that must be filled:
            </p>
            <p className="text-sm">{requiredFields.join(", ")}</p>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleClose} variant="destructive">
            Ignore
          </Button>
          <Button onClick={handleDownload} variant="default">
            Download Missing Data CSV
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MissingFieldCsv;
