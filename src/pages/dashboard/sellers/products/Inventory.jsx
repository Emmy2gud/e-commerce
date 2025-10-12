import {
  DollarSign,
  Store,
  ShoppingCart,
  Users,
  CirclePlus,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "../../../../components/dashboard/products/StatCard";
import { ProductTable } from "../../../../components/dashboard/products/ProductTable";
import { useNavigate } from "react-router-dom";

const inventoryActions = [
  { label: "View Inventory", key: "view" },
  { label: "Update Inventory", key: "edit" },
  { label: "Delete Inventory", key: "delete", danger: true },
];

const inventoryColumns = [
  { key: "checkbox", type: "checkbox" },
  { key: "id", label: "ID", sortable: true },
  { key: "product", label: "Product" },
  { key: "stock", label: "Stock" },
  { key: "stock_alert", label: "Low Stock Alert" },
  { key: "date", label: "Last Updated", sortable: true },
  { key: "actions", type: "actions", actions: inventoryActions },
];

const inventory = [
  {
    id: "INV-101",
    product: "Laptop Stand",
    stock: 129,
    stock_alert: "In Stock",
    date: "Sep 15, 2023",
  },
  {
    id: "INV-102",
    product: "Portable Charger",
    stock: 20,
    stock_alert: "Low Stock",
    date: "Oct 09, 2023",
  },
  {
    id: "INV-103",
    product: "USB Hub",
    stock: 10,
    stock_alert: "Low Stock",
    date: "Nov 21, 2023",
  },
  {
    id: "INV-104",
    product: "Earbuds",
    stock: 5,
    stock_alert: "Critical",
    date: "May 05, 2024",
  },
  {
    id: "INV-105",
    product: "Tablet",
    stock: 0,
    stock_alert: "Out of Stock",
    date: "Mar 10, 2024",
  },
  {
    id: "INV-106",
    product: "Wireless Headphones",
    stock: 20,
    stock_alert: "Low Stock",
    date: "Jun 23, 2023",
  },
];

export const Inventory = () => {
  const navigate = useNavigate();

  const handleAction = (action, row) => {
    if (action.key === "view") navigate(`/dashboard/products/inventory/${row.id}`);
    if (action.key === "edit") navigate(`/dashboard/products/inventory/${row.id}/edit`);
    if (action.key === "delete") console.log("Deleting inventory:", row);
  };

  const handleAddProduct = () => {
    navigate("/dashboard/products/add");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 lg:p-5">
      <header>
        <div className="mx-auto flex flex-col sm:flex-row justify-between max-w-7xl py-4 lg:py-6 px-2 sm:px-4 lg:px-8 gap-4">
          <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">
            Products Inventory
          </h1>
          <div className="flex items-center gap-3">
            <Button 
              className="bg-violet-600 hover:bg-gray-900 text-white text-sm"
              onClick={handleAddProduct}
            >
              <CirclePlus className="h-4 w-4" />
              <span className="hidden sm:inline ml-2">Add Product</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="p-3 lg:p-6">
        <div className="grid gap-4 lg:gap-6 grid-cols-1 mt-3 lg:mt-5">
          <ProductTable data={inventory} columns={inventoryColumns} onAction={handleAction} />
        </div>
      </main>
    </div>
  );
};

export default Inventory;