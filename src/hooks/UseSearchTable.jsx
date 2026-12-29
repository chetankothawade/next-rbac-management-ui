// src/hooks/UseSearchTable.jsx
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";

const UseSearchTable = (debounceTime = 1000, initialValue = null) => {
  const [searchParams] = useSearchParams();

  const initialSearch =
    initialValue !== null ? initialValue : searchParams.get("search") || "";
  const [search, setSearch] = useState(initialSearch);

  const [debouncedSearch] = useDebounce(search, debounceTime);

  return { search, setSearch, debouncedSearch };
};

export default UseSearchTable;
