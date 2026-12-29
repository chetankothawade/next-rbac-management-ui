import { useState } from "react";
import { useDebounce } from "use-debounce";

/**
 * Manage table search input state alongside a debounced value for API queries.
 * @param {number} [debounceTime=1000]
 * @param {string} [initialValue=""]
 */
const useSearchTable = (debounceTime = 1000, initialValue = "") => {
  const [search, setSearch] = useState(initialValue || "");
  const [debouncedSearch] = useDebounce(search, debounceTime);

  return { search, setSearch, debouncedSearch };
};

export default useSearchTable;
