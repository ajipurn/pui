import { useState } from "react";
import { Pagination } from "@/components/pui/pagination/pagination";

const files = 156;

export function PaginationDemo() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  return (
    <Pagination page={page} pageCount={Math.ceil(files / size)} onPageChange={setPage} label="Files" total={files}
      pageSize={size} pageSizes={[10, 20, 50]} onPageSizeChange={setSize} />
  );
}
