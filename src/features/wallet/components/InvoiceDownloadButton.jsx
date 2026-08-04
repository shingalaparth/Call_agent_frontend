import { Button } from "@/shared/ui/button";
import { Download, Loader } from "lucide-react";
import { useState } from "react";

const InvoiceDownloadButton = ({ url }) => {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    window.open(url, "_blank");
    setLoading(true);
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = "invoice.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(objectUrl);
    } catch {
      // new tab already opened above as fallback
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleDownload}
      className="rounded-full"
      disabled={loading}
    >
      {loading ? (
        <Loader className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
    </Button>
  );
};

export default InvoiceDownloadButton;
