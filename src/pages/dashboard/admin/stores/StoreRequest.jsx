import { DollarSign, Store, ShoppingCart, Users, CirclePlus, Calendar, User, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle,DialogDescription,DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react"
import { AdminProductTable } from "../../../../components/dashboard/products/AdminProductTable";
import { Badge } from "@/components/ui/badge";

const storeRequestActions = [
  { label: "View Request", key: "view" },
  {label:"Update Request", key:"update"},
  { label: "Delete Request", key: "delete", danger: true },
];

const categoryColumns = [
  { key: "checkbox", type: "checkbox" }, 
  { key: "id", label: "Request ID" },
  { key: "name", label: "Store Name" },
  { key: "owner", label: "Owner" },
  { key: "status", label: "Status" },
  { key: "date", label: "Requested At" },
  { key: "actions", type: "actions", actions: storeRequestActions }, 
];

const request = [
  {
    id: "REQ-2024-001",
    name: "TechGadgets Store",
    owner: "Alex Johnson",
    email: "alex.j@techgadgets.com",
    phone: "+1 (555) 123-4567",
    status: "Pending",
    date: "Sep 15, 2023",
    description: "Specializing in the latest electronics and gadgets"
  },
  {
    id: "REQ-2024-002",
    name: "FashionHub",
    owner: "Sarah Williams",
    email: "sarah@fashionhub.com",
    phone: "+1 (555) 987-6543",
    status: "Pending",
    date: "Sep 18, 2023",
    description: "Trendy clothes and accessories for all occasions"
  },
  {
    id: "REQ-2024-003",
    name: "HomeEssentials",
    owner: "Michael Chen",
    email: "michael@homeessentials.com",
    phone: "+1 (555) 456-7890",
    status: "Approved",
    date: "Nov 21, 2023",
    description: "Quality home and kitchen appliances"
  },
  {
    id: "REQ-2024-004",
    name: "Fitness World",
    owner: "Emma Rodriguez",
    email: "emma@fitnessworld.com",
    phone: "+1 (555) 234-5678",
    status: "Rejected",
    date: "May 05, 2024",
    description: "Sports equipment and fitness gear"
  },
  {
    id: "REQ-2024-005",
    name: "BookNook",
    owner: "David Kim",
    email: "david@booknook.com",
    phone: "+1 (555) 876-5432",
    status: "Pending",
    date: "Mar 10, 2024",
    description: "Curated collection of books and stationery"
  },
  {
    id: "REQ-2024-006",
    name: "BeautyBliss",
    owner: "Olivia Parker",
    email: "olivia@beautybliss.com",
    phone: "+1 (555) 345-6789",
    status: "Pending",
    date: "Jun 23, 2023",
    description: "Premium beauty and skincare products"
  },
];

export const StoreRequest = () => {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState(null);
    const [selected, setSelected] = useState(null);
    const [status, setStatus] = useState("");
  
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
        <div className="mx-auto flex flex-col sm:flex-row sm:justify-between gap-4 max-w-7xl py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Store Request</h1>
          <div className="flex items-center gap-3">
            {/* Add buttons here if needed */}
          </div>
        </div>
      </header>

      <main className="p-3 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-1 mt-5">
          <AdminProductTable 
            title='Store Requests' 
            description='Review and manage store registration requests.' 
            columns={categoryColumns} 
            data={request}   
            onAction={handleAction}
          />

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md sm:max-w-lg bg-white border-0 rounded-xl shadow-xl max-h-[90vh] flex flex-col">
              <DialogHeader className="mb-2 flex-shrink-0">
                <DialogTitle className="text-xl font-bold text-gray-900">
                  {mode === "view" ? "Store Request Details" : "Process Store Request"}
                </DialogTitle>
                <DialogDescription className="text-gray-500">
                  {mode === "view"
                    ? "Review this store registration request"
                    : "Approve or reject this store registration request"}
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
                              {selected.name}
                            </CardTitle>
                            <p className="text-sm text-gray-500 mt-1">
                              {selected.description}
                            </p>
                          </div>
                          <Badge 
                            className={`${
                              selected.status === "Approved" 
                                ? "bg-green-100 text-green-800" 
                                : selected.status === "Rejected" 
                                ? "bg-red-100 text-red-800" 
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {selected.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Request ID</p>
                            <p className="font-medium">{selected.id}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Submitted</p>
                            <p className="font-medium">{selected.date}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-gray-200 rounded-lg">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-md font-semibold text-gray-900 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Owner Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 grid grid-cols-1 gap-3">
                        <div>
                          <p className="text-xs text-gray-500">Full Name</p>
                          <p className="font-medium">{selected.owner}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Email Address</p>
                          <p className="font-medium text-blue-600">{selected.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Phone Number</p>
                          <p className="font-medium">{selected.phone}</p>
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
                        <SelectItem value="Approved">Approve Request</SelectItem>
                        <SelectItem value="Rejected">Reject Request</SelectItem>
                        <SelectItem value="Pending">Keep Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2">
                    <label className="text-sm font-medium text-gray-700">Notes (Optional)</label>
                    <textarea 
                      className="border border-gray-300 rounded-lg p-3 min-h-[100px] focus:ring-2 focus:ring-violet-500 focus:ring-offset-0"
                      placeholder="Add any notes about this decision..."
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
        </div>
      </main>
    </div>
  );
};

export default StoreRequest;