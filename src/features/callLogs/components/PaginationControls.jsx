import { cn } from "@/lib/utils";
import { Label } from "@/shared/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { computePaginationPages } from "@/shared/utils/pagination";

const PaginationControls = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  itemsPerPageOptions,
  onPageChange,
  onItemsPerPageChange,
}) => {
  return (
    <div className="md:flex items-center justify-between">
      <div className="md:flex items-center gap-2">
        <div className="flex items-center gap-2">
          <Label htmlFor="itemsPerPage" className="text-foreground">
            Items per page:
          </Label>
          <Select
            value={itemsPerPage.toString()}
            onValueChange={onItemsPerPageChange}
            className="!cursor-pointer"
          >
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="cursor-pointer">
              {itemsPerPageOptions.map((option) => (
                <SelectItem key={option} value={option.toString()} className="">
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <span className="text-sm text-muted-foreground md:ml-4 mt-8 md:mt-0">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
          {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} results
        </span>
      </div>

      <div className="md:flex items-center gap-2 mt-4 md:mt-0">
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          Page {currentPage} of {totalPages}
        </span>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) onPageChange(currentPage - 1);
                }}
                className={cn("", currentPage === 1 && "opacity-50 cursor-not-allowed")}
              />
            </PaginationItem>

            {/* Smart pagination with ellipsis */}
            {computePaginationPages(currentPage, totalPages).map((page, index) => {
              if (page === "ellipsis-start" || page === "ellipsis-end") {
                return (
                  <PaginationItem key={`ellipsis-${index}`}>
                    <PaginationEllipsis />
                  </PaginationItem>
                );
              }

              return (
                <PaginationItem key={page}>
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      onPageChange(page);
                    }}
                    isActive={currentPage === page}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              );
            })}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages) onPageChange(currentPage + 1);
                }}
                className={cn("", currentPage === totalPages && "opacity-50 cursor-not-allowed")}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default PaginationControls;
