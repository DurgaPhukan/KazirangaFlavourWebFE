import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface OrderTableProps {
  data?: any[];
  orders?: any[];
  onRowClick?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const OrderTable: React.FC<OrderTableProps> = React.memo(({
  data = [],
  orders = [],
  onRowClick,
  onEdit,
  onDelete,
}) => {
  const tableData = orders.length > 0 ? orders : data;

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            {(onEdit || onDelete) && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.length > 0 ? (
            tableData.map((row: any) => {
              const orderId = row.orderId || row._id || row.id || 'N/A';
              const customerName = row.customerId?.firstName 
                ? `${row.customerId.firstName} ${row.customerId.lastName || ''}`.trim()
                : row.customerId?.email || row.customer || row.customerName || 'N/A';
              const amount = row.vendorTotal || row.totalAmount || row.amount || 0;
              const date = row.createdAt ? new Date(row.createdAt).toLocaleDateString() : row.date || 'N/A';
              
              return (
                <TableRow
                  key={row._id || row.id}
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                  onClick={() => onRowClick?.(row._id || row.id)}
                >
                  <TableCell>{orderId}</TableCell>
                  <TableCell>{customerName}</TableCell>
                  <TableCell>₹{typeof amount === 'number' ? amount.toFixed(2) : amount}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      row.status === 'delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      row.status === 'out_for_delivery' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                      row.status === 'shipped' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                      row.status === 'processing' || row.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      row.status === 'cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                    }`}>
                      {row.status 
                        ? row.status.replace('_', ' ').split(' ').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
                        : 'Pending'}
                    </span>
                  </TableCell>
                  <TableCell>{date}</TableCell>
                  {(onEdit || onDelete) && (
                    <TableCell className="space-x-2">
                      {onEdit && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onEdit(row._id || row.id);
                          }}
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          Edit
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(row._id || row.id);
                          }}
                          className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                        >
                          Delete
                        </button>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-4 text-gray-500 dark:text-gray-400">
                No orders found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
});

OrderTable.displayName = 'OrderTable';

export default OrderTable;
