import { useState } from "react";
import { Pagination } from "@/components/pui/pagination/pagination";
import s from "./control-demo.module.css";

export function PaginationDemo() {
  const [page, setPage] = useState(1);
  return (
    <div className={s.stack}>
      <span role="status">Files {(page - 1) * 20 + 1}–{Math.min(page * 20, 156)} of 156</span>
      <Pagination page={page} pageCount={8} onPageChange={setPage} label="Files" />
    </div>
  );
}
