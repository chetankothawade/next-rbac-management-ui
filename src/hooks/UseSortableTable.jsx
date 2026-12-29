import { useState, useCallback } from "react";

/**
 * Track active sort column/direction and reset pagination to page 1 on sort changes.
 * @param {string} defaultSortField
 * @param {"asc"|"desc"} defaultSortOrder
 * @param {(page: number) => void} setPage
 */
function useSortableTable(defaultSortField, defaultSortOrder, setPage) {
  const [sortedField, setSortedField] = useState(defaultSortField);
  const [sortedBy, setSortedBy] = useState(defaultSortOrder);

  const handleSortByColumn = useCallback(
    (sortedColumn) => {
      const order = sortedField === sortedColumn && sortedBy === "asc";
      const orderBy = order ? "desc" : "asc";
      setSortedField(sortedColumn);
      setSortedBy(orderBy);
      setPage(1);
    },
    [sortedField, sortedBy, setPage]
  );

  const renderSortingIcon = useCallback(
    (fieldName) => {
      if (sortedField === fieldName) {
        const sortIcon = sortedBy === "asc" ? "ri-sort-asc" : "ri-sort-desc";
        return (
          <span className="tbl-sort" aria-hidden="true">
            <i className={sortIcon} />
          </span>
        );
      }
      return "";
    },
    [sortedField, sortedBy]
  );

  return { sortedField, sortedBy, handleSortByColumn, renderSortingIcon };
}

export default useSortableTable;
