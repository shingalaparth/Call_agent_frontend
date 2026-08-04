import { Skeleton } from "@/shared/ui/skeleton";

const RunCampaignSkeleton = () => (
  <div className="h-full overflow-y-auto space-y-6 animate-pulse">
    {/* Page header */}
    <div className="flex items-start justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        <Skeleton className="h-9 w-9 rounded-lg" />
        <Skeleton className="h-11 w-11 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-48" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-9 w-32 rounded-md" />
        <Skeleton className="h-9 w-20 rounded-md" />
        <Skeleton className="h-9 w-36 rounded-md" />
      </div>
    </div>

    {/* Stats row */}
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-28 rounded-xl" />
      ))}
    </div>

    {/* Details card */}
    <Skeleton className="h-52 rounded-xl" />

    {/* Tabs + table */}
    <div className="space-y-3">
      <Skeleton className="h-11 w-full rounded-t-xl" />
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-12 w-full rounded-lg" />
      ))}
    </div>
  </div>
);

export default RunCampaignSkeleton;
