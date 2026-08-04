import {
  applyCountryCode,
  cleanPhoneNumber,
} from "@/features/campaign/utils/phoneNumberUtils";
import { Badge } from "@/shared/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import { FaFileAlt } from "react-icons/fa";

const CsvPreview = ({ users, errorRows, csvFile, csvHeaders, countryCode }) => {
  const displayHeaders = (csvHeaders || []).filter(
    (h) => h.toLowerCase() !== "number"
  );

  const totalRows = users?.length + errorRows?.length;

  const allRows = [...users, ...errorRows].sort(
    (a, b) => a.rowIndex - b.rowIndex
  );

  //  Pre-compute normalized numbers
  const normalizedNumbers = new Map(
    allRows.map((row) => [
      row.rowIndex,
      applyCountryCode(cleanPhoneNumber(row.number), countryCode),
    ])
  );

  // 🔹 Count duplicates using normalized numbers
  const numberCounts = allRows.reduce((acc, row) => {
    if (row.number) {
      const normalized = normalizedNumbers.get(row.rowIndex);
      acc[normalized] = (acc[normalized] || 0) + 1;
    }
    return acc;
  }, {});

  return (
    <Card className="bg-card/10 backdrop-blur-sm border-border text-foreground">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2 text-lg sm:text-xl">
          <FaFileAlt className="h-4 w-4 sm:h-5 sm:w-5" />
          CSV Preview
        </CardTitle>
        <CardDescription className="text-muted-foreground text-sm sm:text-base">
          {totalRows > 0
            ? `Preview of ${Math.min(
                100,
                totalRows
              )} out of ${totalRows} contacts from your CSV file`
            : "Upload a CSV file to see preview"}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {totalRows > 0 ? (
          <div className="space-y-4">
            <div className="overflow-x-auto rounded-lg border border-border max-h-[640px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-accent/50">
                    <TableHead className="text-xs sm:text-sm">Row</TableHead>
                    <TableHead className="text-xs sm:text-sm">Number</TableHead>
                    {displayHeaders.map((field) => (
                      <TableHead key={field} className="text-xs sm:text-sm">
                        {field}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {allRows.slice(0, 100).map((user) => {
                    const isErrorRow = errorRows.some(
                      (err) => err.rowIndex === user.rowIndex
                    );

                    const errorFields = isErrorRow
                      ? errorRows.find((err) => err.rowIndex === user.rowIndex)
                          ?.errorFields || []
                      : [];

                    const displayNumber = normalizedNumbers.get(user.rowIndex);
                    const isDuplicate =
                      user.number && numberCounts[displayNumber] > 1;

                    return (
                      <TableRow
                        key={user.rowIndex}
                        className={`border-border hover:bg-accent/50 ${
                          isErrorRow ? "bg-destructive/20" : ""
                        }`}
                      >
                        <TableCell className="text-xs sm:text-sm">
                          {user.rowIndex}
                        </TableCell>

                        <TableCell
                          className={`text-xs sm:text-sm flex gap-2 items-center ${
                            errorFields.includes("number")
                              ? "bg-warning/20"
                              : ""
                          }`}
                        >
                          {user.number ? (
                            <div className="flex items-center gap-2">
                              <span>{displayNumber}</span>
                              {isDuplicate && (
                                <Badge
                                  variant="destructive"
                                  className="text-xs"
                                >
                                  Duplicate
                                </Badge>
                              )}
                            </div>
                          ) : (
                            <span className="text-destructive">Empty</span>
                          )}
                        </TableCell>

                        {displayHeaders.map((field) => (
                          <TableCell
                            key={field}
                            className={`text-xs sm:text-sm ${
                              errorFields.includes(field) ? "bg-warning/20" : ""
                            }`}
                          >
                            {user.variables?.[field] ? (
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <span className="truncate inline-block w-[140px]">
                                      {String(user.variables[field])}
                                    </span>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p className="max-w-xs break-words">
                                      {String(user.variables[field])}
                                    </p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            ) : (
                              <span className="text-destructive">Empty</span>
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            <div className="text-center">
              <Badge variant="outline" className="text-xs sm:text-sm">
                {totalRows} total rows{" "}
                {errorRows.length > 0 && `(${errorRows.length} with errors)`}
              </Badge>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <FaFileAlt className="h-12 w-12 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">
              {csvFile
                ? "No valid data to preview. Please check your CSV format."
                : "Upload a CSV file to see the preview here."}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CsvPreview;
