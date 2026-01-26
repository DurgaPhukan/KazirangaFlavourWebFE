import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/common';

export interface AdminTableColumn {
  key?: string;
  accessor?: string;
  label?: string;
  header?: string;
  render?: (value: any, row: any) => React.ReactNode;
  [key: string]: any;
}

interface AdminTableProps {
  columns: AdminTableColumn[];
  data: any[];
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
}

export const AdminTable: React.FC<AdminTableProps> = ({
  columns,
  data,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => {
              const headerText = col.label || col.header || col.key || '';
              return <TableHead key={col.key || headerText}>{headerText}</TableHead>;
            })}
            {(onEdit || onDelete) && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row: any, rowIndex: number) => (
            <TableRow key={rowIndex}>
              {columns.map((col) => {
                const colKey = col.accessor || col.key || col.header || '';
                const cellValue = row[colKey];
                return (
                  <TableCell key={`${rowIndex}-${colKey}`}>
                    {col.render ? col.render(cellValue, row) : cellValue}
                  </TableCell>
                );
              })}
              {(onEdit || onDelete) && (
                <TableCell className="flex gap-2">
                  {onEdit && (
                    <Button variant="outline" size="sm" onClick={() => onEdit(row)}>
                      Edit
                    </Button>
                  )}
                  {onDelete && (
                    <Button variant="destructive" size="sm" onClick={() => onDelete(row)}>
                      Delete
                    </Button>
                  )}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminTable;
