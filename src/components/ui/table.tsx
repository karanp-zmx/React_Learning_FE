import * as React from "react";
import { cn } from "@/lib/utils";

/* ================= TABLE WRAPPER ================= */
const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto rounded-2xl border border-gray-300 bg-white shadow-md">
    <table
      ref={ref}
      className={cn(
        "w-full caption-bottom text-sm text-gray-700",
        className
      )}
      {...props}
    />
  </div>
));
Table.displayName = "Table";

/* ================= HEADER ================= */
const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn(
      "bg-yellow-100 border-b border-gray-300",
      className
    )}
    {...props}
  />
));
TableHeader.displayName = "TableHeader";

/* ================= BODY ================= */
const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn(
      "[&_tr:last-child]:border-0",
      className
    )}
    {...props}
  />
));
TableBody.displayName = "TableBody";

/* ================= FOOTER ================= */
const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t border-gray-300 bg-gray-50 font-medium",
      className
    )}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

/* ================= ROW ================= */
const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-gray-300 transition-colors duration-150 hover:bg-blue-100",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

/* ================= HEAD CELL ================= */
const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-12 px-5 text-left align-middle font-semibold tracking-wide text-gray-800 border-r border-gray-300 last:border-r-0",
      className
    )}
    {...props}
  />
));
TableHead.displayName = "TableHead";

/* ================= BODY CELL ================= */
const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      "px-5 py-3 align-middle text-gray-700 border-r border-gray-200 last:border-r-0",
      className
    )}
    {...props}
  />
));
TableCell.displayName = "TableCell";

/* ================= CAPTION ================= */
const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn(
      "mt-4 text-sm text-gray-500",
      className
    )}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
