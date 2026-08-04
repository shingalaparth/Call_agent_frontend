import { Alert, AlertDescription } from "@/shared/ui/alert";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Progress } from "@/shared/ui/progress";
import Papa from "papaparse";
import { useRef, useState } from "react";
import { FaCheckCircle, FaDownload, FaFileAlt, FaTimes } from "react-icons/fa";
import { cleanPhoneNumber } from "@/features/campaign/utils/phoneNumberUtils";

const CsvFileUpload = ({
  csvFile,
  setCsvFile,
  users,
  setUsers,
  setErrorRows,
  setCsvHeaders,
  requiredFields,
  getDynamicFields,
  setMissingFieldRows,
  campaignName,
}) => {
  const fileInputRef = useRef(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileSelect = (file) => {
    const isCsv =
      !!file &&
      ((file.type && file.type.includes("csv")) ||
        /\.csv$/i.test(file.name || ""));

    if (isCsv) {
      if (file.size > 5 * 1024 * 1024) {
        setError("File size exceeds 5MB limit.");
        setCsvFile(null);
        setUsers([]);
        setErrorRows([]);
        setMissingFieldRows([]);
        setUploadSuccess(false);
        setUploadProgress(0);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        return;
      }

      setCsvFile(file);
      setUploadSuccess(false);
      setError("");
      setUploadProgress(0);
      parseCsvFile(file);
    }
  };

  const parseCsvFile = (file) => {
    setUploadProgress(25);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setUploadProgress(75);

        if (results.data.length > 10000) {
          setError(
            `File contains ${results.data.length} rows. Maximum limit is 10,000 rows.`
          );
          setCsvFile(null);
          setUsers([]);
          setErrorRows([]);
          setMissingFieldRows([]);
          setUploadProgress(0);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
          return;
        }

        const dynamicFields = getDynamicFields();
        const requiredFieldsList = ["number", ...dynamicFields];

        const csvHeaders =
          results.meta?.fields || Object.keys(results.data[0] || {});
        setCsvHeaders(csvHeaders);

        // Check if any required fields are missing entirely from CSV headers
        const missingFields = requiredFieldsList.filter(
          (field) => !csvHeaders.includes(field)
        );

        if (missingFields.length > 0) {
          setError(`Missing required fields: ${missingFields.join(", ")}`);
          setUsers([]);
          setErrorRows([]);
          setUploadProgress(0);
          return;
        }

        const parsedUsers = [];
        const errors = [];
        const errorRowsData = [];
        const missingFieldRows = []; // ✅ NEW → Collect rows with empty required fields

        results.data.forEach((row, index) => {
          const user = {
            number: cleanPhoneNumber(row.number),
            variables: {},
            rowIndex: index + 1,
          };

          user.variables = { ...user.variables, ...row };

          // ✅ Check for empty required fields
          const emptyFields = requiredFieldsList.filter((field) => {
            const value = row[field];
            if (value === null || value === undefined) return true;
            if (typeof value === "string") return value.trim() === "";
            return false;
          });

          if (emptyFields.length > 0) {
            missingFieldRows.push({
              ...row,
              emptyFields,
              rowIndex: index + 1,
            });
          }

          parsedUsers.push(user);
        });

        // ✅ Set missing rows to state
        setMissingFieldRows(missingFieldRows);

        setUsers(parsedUsers);
        setErrorRows(errorRowsData);

        if (errors.length > 0) {
          setError(
            `Invalid data in CSV:\n${errors.join(
              "\n"
            )}\nPlease correct the highlighted fields in the preview below.`
          );
          setUploadSuccess(false);
          setUploadProgress(0);
        } else if (parsedUsers.length > 0) {
          setUploadSuccess(true);
          setError("");
          setUploadProgress(100);
        } else {
          setError(
            "No valid data found in CSV. Ensure all required fields have values and there are no duplicates."
          );
          setUploadProgress(0);
        }
      },
      error: (error) => {
        setUploadSuccess(false);
        setError(`Failed to parse CSV file: ${error.message}`);
        setUsers([]);
        setErrorRows([]);
        setUploadProgress(0);
      },
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer?.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInputRef.current?.click();
    }
  };

  const handleRemoveFile = () => {
    setCsvFile(null);
    setUsers([]);
    setErrorRows([]);
    setUploadSuccess(false);
    setError("");
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadSampleTemplate = () => {
    const dynamicFields = getDynamicFields();
    const fields = ["number", ...dynamicFields];

    const csv = Papa.unparse({ fields }, { header: true, data: [] });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      campaignName
        ? `${campaignName}_campaign_template.csv`
        : "campaign_template.csv"
    );

    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center sm:justify-end mb-4">
        <Button
          type="button"
          onClick={downloadSampleTemplate}
          variant="outline"
          className="w-full sm:w-auto bg-card/10 border-border text-foreground hover:bg-accent backdrop-blur-sm"
        >
          <FaDownload className="mr-2 h-4 w-4" />
          Download Template
        </Button>
      </div>

      <div className="space-y-2">
        <Label className="text-foreground text-sm sm:text-base">
          Required CSV Columns
        </Label>
        <div className="flex flex-wrap gap-2">
          {requiredFields.map((field) => (
            <Badge
              key={field}
              variant="secondary"
              className="bg-secondary text-secondary-foreground text-xs sm:text-sm"
            >
              {field}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <Label className="text-foreground text-sm sm:text-base">
            Upload CSV File
          </Label>
          {csvFile && (
            <Button
              type="button"
              size="sm"
              onClick={handleRemoveFile}
              className="bg-destructive/60 hover:bg-destructive text-destructive-foreground"
            >
              <FaTimes className="mr-2 h-4 w-4" />
              Remove File
            </Button>
          )}
        </div>

        <div
          className={`relative border-2 border-dashed rounded-lg p-4 sm:p-8 text-center transition-all duration-300 ${
            dragActive
              ? "border-primary bg-primary/10 scale-105"
              : uploadSuccess
              ? "border-primary bg-primary/10"
              : "border-border hover:border-ring hover:bg-accent/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          role="button"
          tabIndex={0}
          aria-label="Upload CSV file"
          onKeyDown={handleKeyDown}
        >
          <input
            ref={fileInputRef}
            type="file"
            id="csvFileInput"
            accept=".csv"
            onChange={handleFileInputChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />

          <div className="space-y-3 sm:space-y-4">
            {uploadSuccess ? (
              <div className="text-primary flex justify-center">
                <FaCheckCircle className="h-8 w-8 sm:h-12 sm:w-12" />
              </div>
            ) : (
              <div className="text-muted-foreground flex justify-center">
                <FaFileAlt className="h-8 w-8 sm:h-12 sm:w-12" />
              </div>
            )}

            <div className="space-y-2">
              <p className="text-foreground font-medium text-sm sm:text-base">
                {csvFile ? csvFile.name : "Drop your CSV file here"}
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm">
                or click to browse files (Max 5MB)
              </p>
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="w-full max-w-xs mx-auto">
                  <Progress value={uploadProgress} className="h-2" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {error && (
        <Alert className="bg-destructive/20 border-destructive/30">
          <AlertDescription className="text-destructive-foreground whitespace-pre-line text-sm">
            {error}
          </AlertDescription>
        </Alert>
      )}

      {uploadSuccess && users.length > 0 && (
        <Alert className="bg-primary/20 border-primary/30">
          <FaCheckCircle className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary text-sm">
            Successfully uploaded {users.length} contacts
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default CsvFileUpload;
