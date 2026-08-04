export const computePaginationPages = (currentPage, totalPages) => {
  const pages = [];
  const showEllipsis = totalPages > 7;

  if (!showEllipsis) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else if (currentPage <= 4) {
    pages.push(1, 2, 3, 4, 5, "ellipsis-end", totalPages);
  } else if (currentPage >= totalPages - 3) {
    pages.push(
      1,
      "ellipsis-start",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    );
  } else {
    pages.push(
      1,
      "ellipsis-start",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "ellipsis-end",
      totalPages,
    );
  }

  return pages;
};
