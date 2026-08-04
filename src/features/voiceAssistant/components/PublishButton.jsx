import { Button } from "@/shared/ui/button";
import { Loader } from "lucide-react";

const PublishButton = ({ isLoading, onClick }) => {
  return (
    <Button
      onClick={onClick}
      disabled={isLoading}
      size="sm"
      className="bg-primary hover:bg-primary/90 whitespace-nowrap flex items-center"
    >
      {isLoading ? (
        <>
          <Loader className="animate-spin w-3.5 h-3.5" />
          <span className="ml-1.5">Publishing</span>
        </>
      ) : (
        <span>Publish</span>
      )}
    </Button>
  );
};

export default PublishButton;
