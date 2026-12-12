import { useState } from "react";
import { Pagination } from "@/components/pui/pagination/pagination";
import s from "./control-demo.module.css";

const files = 156;

export function PaginationDemo() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  return (
    <div className={`${s.stack} ${s.wide}`}>
      <span role="status">Files {(page - 1) * size + 1}–{Math.min(page * size, files)} of {files}</span>
      <Pagination page={page} pageCount={Math.ceil(files / size)} onPageChange={setPage} label="Files"
        pageSize={size} pageSizes={[10, 20, 50]} onPageSizeChange={setSize} />
    </div>
  );
}
