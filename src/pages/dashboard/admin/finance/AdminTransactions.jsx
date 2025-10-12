import { DollarSign, Store, ShoppingCart, Users, CirclePlus, Download,Clock,XCircle, Calendar, CreditCard, Package, User } from "lucide-react"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle,DialogDescription,DialogFooter } from "@/components/ui/dialog";
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox";
import { StatusDropdown } from "../../../../components/dashboard/ui/StatusDropdown";
import { StatCard } from "../../../../components/dashboard/products/StatCard";
import { ProductTable } from "../../../../components/dashboard/products/ProductTable";
import { AdminProductTable } from "../../../../components/dashboard/products/AdminProductTable";
import { Badge } from "@/components/ui/badge";

const TransactionsActions = [
  { label: "View Details", key: "view" },
  {label:"Update Status", key:"update"},
  { label: "Delete Transaction", key: "delete", danger: true },
];

const transactionsColumns = [
  { key: "checkbox", type: "checkbox" }, 
  { key: "id", label: "Transaction ID" },
  { key: "product", label: "Product" },
  { key: "price", label: "Amount" },
  { key: "customer", label: "Customer" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" },
  { key: "actions", type: "actions", actions:TransactionsActions }, 
];

const statuses = [
  "Paid","Pending","Processing","Failed", "Delivered", "Shipped"
];

const transactions = [
  {
    id: "TXN-2024-001",
    product: "Laptop Stand",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=50&h=50&fit=crop&crop=center",
    price: "$320.00",
    customer: "Olivia Garcia",
    customer_email: "olivia.garcia@example.com",
    date: "Sep 15, 2023",
    status: "Shipped",
    payment_method: "Credit Card",
    order_id: "ORD-2024-001",
    shipping_address: "123 Main St, New York, NY 10001"
  },
  {
    id: "TXN-2024-002",
    product: "Portable Charger",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=50&h=50&fit=crop&crop=center",
    price: "$80.00",
    customer: "Elijah Jones",
    customer_email: "elijah.jones@example.com",
    date: "Oct 09, 2023",
    status: "Delivered",
    payment_method: "PayPal",
    order_id: "ORD-2024-002",
    shipping_address: "456 Oak Ave, Los Angeles, CA 90210"
  },
  {
    id: "TXN-2024-003",
    product: "USB Hub",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=50&h=50&fit=crop&crop=center",
    price: "$60.00",
    customer: "Ava Miller",
    customer_email: "ava.miller@example.com",
    date: "Nov 21, 2023",
    status: "Pending",
    payment_method: "Bank Transfer",
    order_id: "ORD-2024-003",
    shipping_address: "789 Pine St, Chicago, IL 60601"
  },
  {
    id: "TXN-2024-004",
    product: "Earbuds",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=50&h=50&fit=crop&crop=center",
    price: "$45.00",
    customer: "Isabella Harris",
    customer_email: "isabella.harris@example.com",
    date: "May 05, 2024",
    status: "Pending",
    payment_method: "Credit Card",
    order_id: "ORD-2024-004",
    shipping_address: "101 Maple Dr, Houston, TX 77001"
  },
  {
    id: "TXN-2024-005",
    product: "Tablet",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=50&h=50&fit=crop&crop=center",
    price: "$340.00",
    customer: "Mia Jackson",
    customer_email: "mia.jackson@example.com",
    date: "Mar 10, 2024",
    status: "Delivered",
    payment_method: "PayPal",
    order_id: "ORD-2024-005",
    shipping_address: "202 Elm St, Phoenix, AZ 85001"
  },
  {
    id: "TXN-2024-006",
    product: "Wireless Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=50&h=50&fit=crop&crop=center",
    price: "$200.00",
    customer: "Liam Johnson",
    customer_email: "liam.johnson@example.com",
    date: "Jun 23, 2023",
    status: "Processing",
    payment_method: "Credit Card",
    order_id: "ORD-2024-006",
    shipping_address: "303 Cedar Ln, Philadelphia, PA 19101"
  },
];

export const AdminTransactions = () => {
      const [status, setStatus] = useState("");
      const [open, setOpen] = useState(false);
      const [mode, setMode] = useState(null);
      const [selected, setSelected] = useState(null);
    
      const handleAction = (action, row) => {
        if (["view", "update"].includes(action.key)) {
          setSelected(row);
          setMode(action.key);
          setStatus(row.status);
          setOpen(true);
        }
        if (action.key === "delete") console.log("Delete request:", row);
      };
  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <header className="">
        <div className="mx-auto flex flex-col sm:flex-row sm:justify-between gap-4 max-w-7xl py-6 px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Transactions</h1>
            <p className="text-sm sm:text-base text-gray-400">Track your payments, refunds, and transactions</p>   
          </div>
          <div className="flex items-center gap-3 self-start sm:self-center">
            <Button className="bg-violet-600 hover:bg-gray-900 text-white text-sm sm:text-base">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
<StatCard
  title="Total Transactions"
  value="12,156"
  change="+8.2%"
  changeType="increase"
  icon={Store}
  description="All processed payments"
/>

<StatCard
  title="Completed Payments"
  value="9,842"
  change="+6.4%"
  changeType="increase"
  icon={DollarSign}
  description="Successfully settled orders"
/>

<StatCard
  title="Pending Payments"
  value="1,765"
  change="-3.1%"
  changeType="decrease"
  icon={Clock}
  description="Awaiting confirmation or processing"
/>

<StatCard
  title="Refunded / Failed"
  value="549"
  change="+1.8%"
  changeType="increase"
  icon={XCircle}
  description="Refunded or failed transactions"
/>

    </div>


        <div className="grid gap-6 lg:grid-cols-1 mt-5">
    <AdminProductTable columns={transactionsColumns} data={transactions} onAction={handleAction}/>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-md sm:max-w-lg bg-white border-0 rounded-xl shadow-xl overflow-y-auto max-h-[90vh] flex flex-col">
            <DialogHeader className="mb-2 flex-shrink-0">
              <DialogTitle className="text-xl font-bold text-gray-900">
                {mode === "view" ? "Transaction Details" : "Update Transaction Status"}
              </DialogTitle>
              <DialogDescription className="text-gray-500">
                {mode === "view"
                  ? "Detailed information about this transaction"
                  : "Review and update the status of this transaction"}
              </DialogDescription>
            </DialogHeader>

            {selected && (
              <div className="space-y-4">
                <Card className="border border-gray-200 rounded-lg">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg font-bold text-gray-900">
                          Transaction #{selected.id}
                        </CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          Order #{selected.order_id}
                        </p>
                      </div>
                      <Badge 
                        className={`${
                          selected.status === "Paid" || selected.status === "Delivered"
                            ? "bg-green-100 text-green-800" 
                            : selected.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800" 
                            : selected.status === "Processing"
                            ? "bg-blue-100 text-blue-800" 
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {selected.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-4 mb-4">
                      <img 
                        src={selected.image} 
                        alt={selected.product} 
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{selected.product}</h3>
                        <p className="text-lg font-bold text-violet-600">{selected.price}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Transaction Date</p>
                        <p className="font-medium flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {selected.date}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Payment Method</p>
                        <p className="font-medium flex items-center gap-1">
                          <CreditCard className="w-4 h-4" />
                          {selected.payment_method}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-gray-200 rounded-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-md font-semibold text-gray-900 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Customer Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 grid grid-cols-1 gap-3">
                    <div>
                      <p className="text-xs text-gray-500">Customer Name</p>
                      <p className="font-medium">{selected.customer}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email Address</p>
                      <p className="font-medium text-blue-600">{selected.customer_email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Shipping Address</p>
                      <p className="font-medium">{selected.shipping_address}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {mode === "update" && (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 gap-2">
                  <label className="text-sm font-medium text-gray-700">Update Status</label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="border-gray-300 focus:ring-2 focus:ring-violet-500 focus:ring-offset-0">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((stat) => (
                        <SelectItem key={stat} value={stat}>
                          {stat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-1 gap-2">
                  <label className="text-sm font-medium text-gray-700">Notes (Optional)</label>
                  <textarea 
                    className="border border-gray-300 rounded-lg p-3 min-h-[100px] focus:ring-2 focus:ring-violet-500 focus:ring-offset-0"
                    placeholder="Add any notes about this status update..."
                  />
                </div>
              </div>
            )}

            <DialogFooter className="mt-6">
              <Button 
                variant="outline" 
                onClick={() => setOpen(false)}
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Close
              </Button>
              {mode === "update" && (
                <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                  Save Changes
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default AdminTransactions;