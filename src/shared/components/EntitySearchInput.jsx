import { useDebounce } from "@/shared/hooks/useDebounce";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/shared/ui/popover";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EntitySearchInput = ({
  items = [],
  onSelect,
  placeholder = "Search…",
  getLabel = (item) => item.name,
}) => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 250);
  const [activeQuery, setActiveQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Intercept Ctrl+F / Cmd+F to focus this input instead of browser find
  useEffect(() => {
    const onGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "f") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onGlobalKeyDown);
    return () => document.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  // Sync debounced value into activeQuery
  useEffect(() => {
    setActiveQuery(debouncedQuery);
    setOpen(debouncedQuery.trim().length > 0);
    setActiveIndex(-1);
  }, [debouncedQuery]);

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex < 0 || !listRef.current) return;
    const el = listRef.current.querySelectorAll("li")[activeIndex];
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const filtered = activeQuery.trim()
    ? items.filter(
        (item) =>
          !item.archivedAt &&
          getLabel(item).toLowerCase().includes(activeQuery.trim().toLowerCase())
      )
    : [];

  const handleSelect = (item) => {
    setQuery("");
    setActiveQuery("");
    setOpen(false);
    setActiveIndex(-1);
    onSelect(item);
  };

  const handleClear = () => {
    setQuery("");
    setActiveQuery("");
    setOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (open && activeIndex >= 0 && filtered[activeIndex]) {
        handleSelect(filtered[activeIndex]);
      } else if (query.trim()) {
        setActiveQuery(query);
        setOpen(true);
        setActiveIndex(-1);
      }
      return;
    }

    if (!open || filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? filtered.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div className="flex items-center gap-2 h-9 w-60 px-3 rounded-lg border border-border bg-background text-sm focus-within:border-ring transition-colors">
          <Search className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground text-foreground min-w-0"
          />
          {query && (
            <button
              onClick={handleClear}
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </PopoverAnchor>

      <PopoverContent
        align="start"
        sideOffset={6}
        className="w-60 p-0"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={() => {
          setOpen(false);
          setActiveIndex(-1);
        }}
      >
        {filtered.length === 0 ? (
          <p className="px-3 py-2 text-sm text-muted-foreground">No results found</p>
        ) : (
          <ul ref={listRef} className="max-h-56 overflow-y-auto py-1">
            {filtered.map((item, index) => (
              <li key={item._id || item.slug}>
                <button
                  className={`w-full text-left px-3 py-2 text-sm text-foreground transition-colors truncate ${
                    index === activeIndex ? "bg-accent" : "hover:bg-accent"
                  }`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(item);
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  {getLabel(item)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default EntitySearchInput;
