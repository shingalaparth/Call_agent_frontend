/**
 * Reusable animated skeleton card used on list pages while data is loading.
 *
 * Props:
 *   extraRows  — number of additional skeleton rows to render between the
 *                header and the bottom button (default: 0).
 *                Use 1 for workspace cards, 2 for assistant cards.
 */
const CardSkeleton = ({ extraRows = 0 }) => (
  <div className="relative p-5 rounded-xl bg-card border border-border animate-pulse">
    {/* Header: avatar + two text lines + menu placeholder */}
    <div className="flex justify-between items-start gap-2 mb-4">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-muted flex-shrink-0" />
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-muted" />
          <div className="h-3 w-20 rounded bg-muted" />
        </div>
      </div>
      <div className="w-7 h-7 rounded bg-muted flex-shrink-0" />
    </div>

    {/* Optional extra rows (voice/phone pills, etc.) */}
    {extraRows > 0 && (
      <div className="space-y-2 mb-4">
        {Array.from({ length: extraRows }).map((_, i) => (
          <div key={i} className="h-8 rounded-lg bg-muted" />
        ))}
      </div>
    )}

    {/* Bottom button */}
    <div className="h-9 rounded-lg bg-muted mt-1" />
  </div>
);

export default CardSkeleton;
