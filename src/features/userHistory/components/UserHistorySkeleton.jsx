import { Skeleton } from "@/shared/ui/skeleton";

const UserHistorySkeleton = () => {
  return (
    <div className="h-full overflow-y-auto" role="status" aria-label="Loading phone history">
      <span className="sr-only">Loading phone history data...</span>

      {/* Back button */}
      <Skeleton className="h-7 w-28 mb-5 rounded-md" />

      {/* Page header */}
      <div className="flex items-center gap-3 mb-6">
        <Skeleton className="w-11 h-11 rounded-xl flex-shrink-0" />
        <div className="space-y-1.5">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3 w-28" />
        </div>
      </div>

      {/* Stats — single card with 3 sections */}
      <div className="bg-card border border-border rounded-xl flex divide-x divide-border mb-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 flex-1 px-5 py-4">
            <Skeleton className="w-8 h-8 rounded-lg flex-shrink-0" />
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-5 w-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Timeline label */}
      <Skeleton className="h-4 w-24 mb-4" />

      {/* Timeline items */}
      <div className="space-y-0">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex flex-col items-center flex-shrink-0">
              <Skeleton className="w-9 h-9 rounded-full" />
              {index < 3 && <div className="w-0.5 flex-1 bg-border mt-1 min-h-[24px]" />}
            </div>
            <div className={`flex-1 min-w-0 ${index < 3 ? "pb-6" : ""}`}>
              <Skeleton className="h-3 w-32 mb-2 mt-1.5" />
              <div className="bg-card border border-border rounded-xl p-4 flex justify-between items-center">
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserHistorySkeleton;
