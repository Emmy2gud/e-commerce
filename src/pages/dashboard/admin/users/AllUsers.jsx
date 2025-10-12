import { DollarSign, Store, ShoppingCart, Users, CirclePlus, Calendar, User, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button";
import { StatCard } from "../../../../components/dashboard/products/StatCard";
import { ProductTable } from "../../../../components/dashboard/products/ProductTable";
import { AdminProductTable } from "../../../../components/dashboard/products/AdminProductTable";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle,DialogDescription,DialogFooter } from "@/components/ui/dialog";
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const UsersActions = [
  { label: "View Details", key: "view" },
  {label:"Update Status", key:"update"},
  { label: "Delete User", key: "delete", danger: true },
];

const statuses = [
  "Active","Suspended"
];

const usersColumns = [
  { key: "checkbox", type: "checkbox" }, 
  { key: "id", label: "User ID" },
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "email", label: "Email" },
  { key: "status", label: "Status" },
  { key: "orders", label: "Orders" },
  { key: "date", label: "Joined At" },
  { key: "actions", type: "actions", actions:UsersActions }, 
];

const users= [
  {
    id: "USR-001",
    name:"Olivia Garcia",
    role:"Buyer",
    email:"olivia.garcia@example.com",
    phone: "+1 (555) 123-4567",
    status:"Active",
    orders:"5",
    date: "Sep 15, 2023",
    last_login: "2 hours ago",
    location: "New York, USA"
  },
  {
    id: "USR-002",
    name:"Elijah Jones",
    role:"Seller",
    email:"elijah.jones@example.com",
    phone: "+1 (555) 987-6543",
    status:"Suspended",
    orders:"50",
    date: "Sep 15, 2023",
    last_login: "1 week ago",
    location: "Los Angeles, USA"
  },
  {
    id: "USR-003",
    name:"Sophia Williams",
    role:"Buyer",
    email:"sophia.w@example.com",
    phone: "+1 (555) 456-7890",
    status:"Active",
    orders:"12",
    date: "Nov 21, 2023",
    last_login: "1 day ago",
    location: "Chicago, USA"
  },
  {
    id: "USR-004",
    name:"Mason Brown",
    role:"Seller",
    email:"mason.brown@example.com",
    phone: "+1 (555) 234-5678",
    status:"Active",
    orders:"85",
    date: "May 05, 2024",
    last_login: "3 hours ago",
    location: "Houston, USA"
  },
  {
    id: "USR-005",
    name:"Isabella Davis",
    role:"Buyer",
    email:"isabella.d@example.com",
    phone: "+1 (555) 876-5432",
    status:"Active",
    orders:"3",
    date: "Mar 10, 2024",
    last_login: "5 days ago",
    location: "Phoenix, USA"
  },
  {
    id: "USR-006",
    name:"James Miller",
    role:"Seller",
    email:"james.miller@example.com",
    phone: "+1 (555) 345-6789",
    status:"Suspended",
    orders:"32",
    date: "Jun 23, 2023",
    last_login: "2 weeks ago",
    location: "Philadelphia, USA"
  },
];

export const AllUsers = () => {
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
        <div className="mx-auto flex flex-col sm:flex-row sm:justify-between gap-4 max-w-7xl py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">All Users</h1>
          <div className="flex items-center gap-3">
            {/* Add buttons here if needed */}
          </div>
        </div>
      </header>

      <main className="p-3 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-1 mt-5">
          <AdminProductTable 
            title='Users List' 
            description='View and manage all users in the system.' 
            columns={usersColumns} 
            data={users} 
            onAction={handleAction}
          />
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-md sm:max-w-lg overflow-y-auto  bg-white border-0 rounded-xl shadow-xl max-h-[90vh] flex flex-col">
            <DialogHeader className="mb-2 flex-shrink-0">
              <DialogTitle className="text-xl font-bold text-gray-900">
                {mode === "view" ? "User Details" : "Update User Status"}
              </DialogTitle>
              <DialogDescription className="text-gray-500">
                {mode === "view"
                  ? "Detailed information about this user"
                  : "Review and update the status of this user"}
              </DialogDescription>
            </DialogHeader>

            {selected && (
              <div className="space-y-4">
                <Card className="border border-gray-200 rounded-lg">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg font-bold text-gray-900">
                          {selected.name}
                        </CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          {selected.role}
                        </p>
                      </div>
                      <Badge 
                        className={`${
                          selected.status === "Active" 
                            ? "bg-green-100 text-green-800" 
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
                        <p className="text-xs text-gray-500">User ID</p>
                        <p className="font-medium">{selected.id}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Member Since</p>
                        <p className="font-medium">{selected.date}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Total Orders</p>
                        <p className="font-medium">{selected.orders}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Last Login</p>
                        <p className="font-medium">{selected.last_login}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-gray-200 rounded-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-md font-semibold text-gray-900 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 grid grid-cols-1 gap-3">
                    <div>
                      <p className="text-xs text-gray-500">Email Address</p>
                      <p className="font-medium text-blue-600">{selected.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone Number</p>
                      <p className="font-medium">{selected.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="font-medium">{selected.location}</p>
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

export default AllUsers;