import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
  const navigate = useNavigate();
  const handleGoBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center p-4">
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <p
            aria-hidden="true"
            className="text-[120px] md:text-[200px] font-bold text-foreground leading-none tracking-wider"
          >
            404
          </p>
          <div
            aria-hidden="true"
            className="w-32 h-1 bg-foreground mx-auto rounded-full"
          ></div>
        </div>
        <div className="mb-8">
          <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-muted-foreground text-lg">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
        <div className="mt-8">
          <button
            type="button"
            onClick={handleGoBack}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-80 transition-opacity"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
