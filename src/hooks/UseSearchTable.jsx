// src/hooks/useSearchTable.jsx
import { useState } from "react";
import { useDebounce } from "use-debounce";

const useSearchTable = (debounceTime = 1000, initialValue = "") => {
  const [search, setSearch] = useState(initialValue || "");
  const [debouncedSearch] = useDebounce(search, debounceTime);

  return { search, setSearch, debouncedSearch };
};

export default useSearchTable;
