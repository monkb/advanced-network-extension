import React, { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getSortedRowModel,
  SortingState,
} from '@tanstack/react-table';
import { NetworkRequest } from '../../common/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { ArrowUpDown, ArrowUp, ArrowDown, Zap } from "lucide-react";

interface NetworkTableProps {
  data: NetworkRequest[];
  onSelectRequest: (request: NetworkRequest) => void;
  selectedRequestId?: string;
}

const columnHelper = createColumnHelper<NetworkRequest>();

const NetworkTable: React.FC<NetworkTableProps> = ({ data, onSelectRequest, selectedRequestId }) => {
  const columns = useMemo(() => [
    columnHelper.display({
      id: 'nextjs',
      size: 30,
      header: '',
      cell: (info) => {
        const isNextjs = info.row.original.isNextjs;
        return isNextjs ? (
          <div className="flex justify-center items-center h-full" title="Next.js Special Request">
            <Zap className="h-3 w-3 text-yellow-500 fill-yellow-500" />
          </div>
        ) : null;
      },
    }),
    columnHelper.accessor('url', {
      header: 'Name',
      size: 200,
      cell: (info) => {
        const url = info.getValue();
        const fileName = url.substring(url.lastIndexOf('/') + 1) || url;
        return <div className="truncate font-medium" title={url}>{fileName}</div>;
      },
    }),
    columnHelper.accessor('host', {
      header: 'Host',
      size: 150,
      cell: (info) => <div className="truncate text-muted-foreground" title={info.getValue()}>{info.getValue()}</div>,
    }),
    columnHelper.accessor('path', {
      header: 'Path',
      size: 200,
      cell: (info) => <div className="truncate text-muted-foreground" title={info.getValue()}>{info.getValue()}</div>,
    }),
    columnHelper.accessor('method', {
      header: 'Method',
      size: 80,
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      size: 80,
      cell: (info) => {
        const status = info.getValue();
        const color = status >= 400 ? 'text-destructive' : status >= 300 ? 'text-yellow-500' : 'text-green-500';
        return <span className={cn("font-medium", color)}>{status}</span>;
      },
    }),
    columnHelper.accessor('type', {
      header: 'Type',
      size: 80,
    }),
    columnHelper.accessor('size', {
      header: 'Size',
      size: 80,
      cell: (info) => {
        const size = info.getValue();
        if (size === 0) return '0 B';
        const i = Math.floor(Math.log(size) / Math.log(1024));
        return (size / Math.pow(1024, i)).toFixed(2) + ' ' + ['B', 'kB', 'MB', 'GB', 'TB'][i];
      },
    }),
    columnHelper.accessor('time', {
      header: 'Time',
      size: 80,
      cell: (info) => `${info.getValue().toFixed(0)} ms`,
    }),
  ], []);

  const [columnVisibility, setColumnVisibility] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility,
      sorting,
    },
    onColumnVisibilityChange: setColumnVisibility,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    columnResizeMode: 'onChange',
  });

  return (
    <div className="flex flex-col h-full overflow-hidden border-t border-border">
      <ScrollArea className="flex-1">
        <div style={{ width: table.getCenterTotalSize() }}>
          <Table className="text-[10px] table-fixed">
            <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10 shadow-sm">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="h-8 px-2 border-r border-border font-semibold text-muted-foreground whitespace-nowrap relative select-none"
                      style={{ width: header.getSize() }}
                    >
                      <div
                        className={cn(
                          "flex items-center cursor-pointer hover:text-foreground",
                          header.column.getCanSort() && "cursor-pointer select-none"
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && (
                          <span className="ml-1">
                            {{
                              asc: <ArrowUp className="h-3 w-3" />,
                              desc: <ArrowDown className="h-3 w-3" />,
                            }[header.column.getIsSorted() as string] ?? <ArrowUpDown className="h-2 w-2 opacity-50" />}
                          </span>
                        )}
                      </div>
                      <div
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                        className={cn(
                          "absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/50 touch-none",
                          header.column.getIsResizing() ? "bg-primary w-1" : "bg-transparent"
                        )}
                      />
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  onClick={() => onSelectRequest(row.original)}
                  className={cn(
                    "cursor-default hover:bg-accent border-b border-border transition-colors",
                    selectedRequestId === row.original.id && "bg-accent/80"
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell 
                      key={cell.id} 
                      className="h-7 px-2 truncate border-r border-border py-0"
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ScrollArea>
      
      {/* Column Customizer Toggle */}
      <div className="p-1 px-2 bg-muted/50 border-t border-border flex items-center text-[9px] text-muted-foreground">
        <span className="mr-2 font-semibold text-[10px]">COLUMNS:</span>
        <div className="flex flex-wrap gap-x-4">
          {table.getAllLeafColumns().map((column) => (
            <label key={column.id} className="flex items-center space-x-1 cursor-pointer hover:text-foreground">
              <Checkbox
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
                className="w-3 h-3 rounded-none"
              />
              <span className="capitalize text-[10px]">{column.id}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NetworkTable;
