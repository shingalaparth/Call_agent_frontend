import { Skeleton } from "@/shared/ui/skeleton";

const VoiceAssistantDetailsSkeleton = () => {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden font-sans">
      {/* Main */}
      <main className="flex h-full w-full flex-1 flex-col overflow-hidden px-4 py-2">
        {/* Toolbar */}
        <div className="flex shrink-0 items-center justify-end gap-2 py-3">
          <Skeleton className="h-10 w-24 rounded-md" />
          <Skeleton className="h-10 w-10 rounded-md" />
          <Skeleton className="h-10 w-28 rounded-md" />
        </div>

        {/* Content block */}
        <div className="mt-2 flex flex-1 overflow-hidden rounded-xl border border-border bg-background">
          {/* Left column */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* Tab bar */}
            <div className="flex h-12 shrink-0 items-center gap-6 border-b border-border bg-background px-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-20" />
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 overflow-y-auto bg-muted/30 p-6">
              <div className="mx-auto max-w-4xl space-y-6">
                <Skeleton className="h-36 w-full rounded-xl" />
                <Skeleton className="h-64 w-full rounded-xl" />
                <Skeleton className="h-48 w-full rounded-xl" />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="hidden w-80 shrink-0 flex-col border-l border-border bg-background md:flex lg:w-96">
            <div className="border-b border-border bg-muted/50 p-4">
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto bg-muted/20 p-4">
              <Skeleton className="h-32 w-full rounded-lg" />
              <Skeleton className="h-48 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VoiceAssistantDetailsSkeleton;
