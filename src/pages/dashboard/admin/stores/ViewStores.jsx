import {
  DollarSign,
  Store,
  ShoppingCart,
  Users,
  CirclePlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "../../../../components/dashboard/products/StatCard";
import { ProductTable } from "../../../../components/dashboard/products/ProductTable";
import { AdminProductTable } from "../../../../components/dashboard/products/AdminProductTable";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const storeActions = [
  { label: "View Store", key: "view" },
  { label: "Delete Store", key: "delete", danger: true },
];
const storeColumns = [
  { key: "checkbox", type: "checkbox" },
  { key: "id", label: "Store ID" },
  { key: "name", label: "Name" },
  { key: "description", label: "Description" },
  { key: "total_products", label: "Total Products" },
  { key: "date", label: "Created At" },
  { key: "actions", type: "actions", actions: storeActions },
];

const stores = [
  {
    id: "STR-001",
    name: "TechGadgets Store",
    description: "Premium electronics and gadgets for tech enthusiasts",
    total_products: "120",
    date: "Sep 15, 2023",
    owner: "Alex Johnson",
    email: "alex.j@techgadgets.com",
    status: "Active",
    rating: "4.8",
    sales: "1,250",
  },
  {
    id: "STR-002",
    name: "FashionHub",
    description: "Trendy clothes and accessories for all occasions",
    total_products: "80",
    date: "Sep 15, 2023",
    owner: "Sarah Williams",
    email: "sarah@fashionhub.com",
    status: "Active",
    rating: "4.6",
    sales: "980",
  },
  {
    id: "STR-003",
    name: "HomeEssentials",
    description: "Quality home and kitchen appliances",
    total_products: "150",
    date: "Nov 21, 2023",
    owner: "Michael Chen",
    email: "michael@homeessentials.com",
    status: "Active",
    rating: "4.9",
    sales: "1,450",
  },
  {
    id: "STR-004",
    name: "Fitness World",
    description: "Sports equipment and fitness gear",
    total_products: "80",
    date: "May 05, 2024",
    owner: "Emma Rodriguez",
    email: "emma@fitnessworld.com",
    status: "Pending",
    rating: "4.5",
    sales: "760",
  },
  {
    id: "STR-005",
    name: "BookNook",
    description: "Curated collection of books and stationery",
    total_products: "300",
    date: "Mar 10, 2024",
    owner: "David Kim",
    email: "david@booknook.com",
    status: "Active",
    rating: "4.7",
    sales: "2,100",
  },
  {
    id: "STR-006",
    name: "BeautyBliss",
    description: "Premium beauty and skincare products",
    total_products: "200",
    date: "Jun 23, 2023",
    owner: "Olivia Parker",
    email: "olivia@beautybliss.com",
    status: "Suspended",
    rating: "4.4",
    sales: "1,800",
  },
];

export const ViewStores = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(null);
  const [selected, setSelected] = useState(null);

  const handleAction = (action, row) => {
    if (["view", "update"].includes(action.key)) {
      setSelected(row);
      setMode(action.key);
      setOpen(true);
    }
    if (action.key === "delete") console.log("Delete request:", row);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <header className="">
        <div className="mx-auto flex flex-col sm:flex-row sm:justify-between gap-4 max-w-7xl py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            All Stores
          </h1>
          <div className="flex items-center gap-3">
            {/* Add buttons here if needed */}
          </div>
        </div>
      </header>

      <main className="p-3 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-1 mt-5">
          <AdminProductTable
            title="Stores List"
            description="View and manage all product stores"
            columns={storeColumns}
            data={stores}
            onAction={handleAction}
          />
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-md sm:max-w-lg bg-white border-0 rounded-xl shadow-xl max-h-[90vh] flex flex-col">
            <DialogHeader className="mb-2 flex-shrink-0">
              <DialogTitle className="text-xl font-bold text-gray-900">
                {mode === "view" ? "Store Details" : "Store Details"}
              </DialogTitle>
              <DialogDescription className="text-gray-500">
                {mode === "view"
                  ? "Detailed information about this store"
                  : "Review and manage this store"}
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
                            selected.status === "Active" 
                              ? "bg-green-100 text-green-800" 
                              : selected.status === "Pending" 
                              ? "bg-yellow-100 text-yellow-800" 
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
                          <p className="text-xs text-gray-500">Store ID</p>
                          <p className="font-medium">{selected.id}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Rating</p>
                          <p className="font-medium">{selected.rating}/5.0</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total Products</p>
                          <p className="font-medium">{selected.total_products}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total Sales</p>
                          <p className="font-medium">{selected.sales}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Created</p>
                          <p className="font-medium">{selected.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-gray-200 rounded-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-md font-semibold text-gray-900">
                        Owner Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-1 gap-2">
                        <div>
                          <p className="text-xs text-gray-500">Name</p>
                          <p className="font-medium">{selected.owner}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Email</p>
                          <p className="font-medium text-blue-600">{selected.email}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            <DialogFooter className="mt-4 flex-shrink-0">
              <Button 
                variant="outline" 
                onClick={() => setOpen(false)}
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Close
              </Button>
              <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                Manage Store
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default ViewStores;