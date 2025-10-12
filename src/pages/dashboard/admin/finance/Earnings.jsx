import { DollarSign, Store, ShoppingCart, Users, CirclePlus, Download,CheckCircle,XCircle,Clock, Calendar, CreditCard, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusDropdown } from "../../../../components/dashboard/ui/StatusDropdown";
import { StatCard } from "../../../../components/dashboard/products/StatCard";
import { ProductTable } from "../../../../components/dashboard/products/ProductTable";
import { Dialog, DialogContent, DialogHeader, DialogTitle,DialogDescription,DialogFooter } from "@/components/ui/dialog";
import { useState } from "react"
import { AdminProductTable } from "../../../../components/dashboard/products/AdminProductTable";
import { Badge } from "@/components/ui/badge";

const EarningsActions = [
  { label: "View Details", key: "view" },
  {label:"Update Status", key:"update"},
  { label: "Delete Payout", key: "delete", danger: true },
];

const earningColumns = [
  { key: "checkbox", type: "checkbox" }, 
  { key: "id", label: "Payout ID" },
  { key: "orders", label: "Total Orders" },
  { key: "amount", label: "Gross Amount" },
  { key: "fee", label: "Platform Fee" },
  { key: "net_paid", label: "Net Paid" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" }, 
  { key: "actions", type: "actions", actions: EarningsActions }, 
];

const payouts = [
  {
    id: "POUT-301",
    orders: "2",
    amount: "$640.00",
    fee: "$64.00",
    net_paid: "$576.00",
    date: "Sep 15, 2023",
    status: "Paid",
    vendor: "TechGadgets Store",
    vendor_email: "finance@techgadgets.com",
    payment_method: "Bank Transfer"
  },
  {
    id: "POUT-302",
    orders: "5",
    amount: "$1,200.00",
    fee: "$120.00",
    net_paid: "$1,080.00",
    date: "Oct 09, 2023",
    status: "Pending",
    vendor: "FashionHub",
    vendor_email: "payments@fashionhub.com",
    payment_method: "PayPal"
  },
  {
    id: "POUT-303",
    orders: "3",
    amount: "$460.00",
    fee: "$46.00",
    net_paid: "$414.00",
    date: "Nov 21, 2023",
    status: "Failed",
    vendor: "HomeEssentials",
    vendor_email: "accounts@homeessentials.com",
    payment_method: "Bank Transfer"
  },
  {
    id: "POUT-304",
    orders: "7",
    amount: "$2,345.00",
    fee: "$235.00",
    net_paid: "$2,110.00",
    date: "May 05, 2024",
    status: "Processing",
    vendor: "Fitness World",
    vendor_email: "finance@fitnessworld.com",
    payment_method: "Stripe"
  },
  {
    id: "POUT-305",
    orders: "4",
    amount: "$980.00",
    fee: "$98.00",
    net_paid: "$882.00",
    date: "Jun 23, 2024",
    status: "Paid",
    vendor: "BookNook",
    vendor_email: "payments@booknook.com",
    payment_method: "Bank Transfer"
  },
];

const statuses = [
  "Paid","Pending","Processing","Failed"
];

export const Earnings = () => {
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
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Earnings</h1>
            <p className="text-sm sm:text-base text-gray-400">Track your payments, refunds, and payouts</p>   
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
  title="Total Payouts"
  value="$42,156"
  change="+6.4%"
  changeType="increase"
  icon={DollarSign}
  description="All disbursed vendor earnings"
/>

<StatCard
  title="Pending Payouts"
  value="$8,765"
  change="-2.1%"
  changeType="decrease"
  icon={Clock}
  description="Awaiting approval or processing"
/>

<StatCard
  title="Completed Payouts"
  value="$33,245"
  change="+5.7%"
  changeType="increase"
  icon={CheckCircle}
  description="Successfully paid vendors"
/>

<StatCard
  title="Failed / Returned"
  value="$146"
  change="+1.3%"
  changeType="increase"
  icon={XCircle}
  description="Failed transfers or returned funds"
/>

    </div>


        <div className="grid gap-6 lg:grid-cols-1 mt-5">
    <AdminProductTable title='Earnings List' description='View and manage all product earnings.' columns={earningColumns} data={payouts} onAction={handleAction}/>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-md sm:max-w-lg bg-white border-0 rounded-xl shadow-xl max-h-[90vh] flex flex-col">
            <DialogHeader className="mb-2 flex-shrink-0">
              <DialogTitle className="text-xl font-bold text-gray-900">
                {mode === "view" ? "Payout Details" : "Update Payout Status"}
              </DialogTitle>
              <DialogDescription className="text-gray-500">
                {mode === "view"
                  ? "Detailed information about this payout"
                  : "Review and update the status of this payout"}
              </DialogDescription>
            </DialogHeader>

            {selected && (
              <div className="overflow-y-auto pr-2 -mr-2 flex-grow">
                <div className="space-y-4">
                  <Card className="border border-gray-200 rounded-lg">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg font-bold text-gray-900">
                            Earnings #{selected.id}
                          </CardTitle>
                          <p className="text-sm text-gray-500 mt-1">
                            {selected.vendor}
                          </p>
                        </div>
                        <Badge 
                          className={`${
                            selected.status === "Paid" 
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
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Gross Amount</p>
                          <p className="font-medium text-lg">{selected.amount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Platform Fee</p>
                          <p className="font-medium text-lg text-red-600">-{selected.fee}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Net Paid</p>
                          <p className="font-medium text-lg text-green-600">{selected.net_paid}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total Orders</p>
                          <p className="font-medium text-lg">{selected.orders}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Payment Date</p>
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
                      <CardTitle className="text-md font-semibold text-gray-900">
                        Vendor Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-1 gap-2">
                        <div>
                          <p className="text-xs text-gray-500">Vendor Name</p>
                          <p className="font-medium">{selected.vendor}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Contact Email</p>
                          <p className="font-medium text-blue-600">{selected.vendor_email}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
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

            <DialogFooter className="mt-6 flex-shrink-0">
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

export default Earnings;