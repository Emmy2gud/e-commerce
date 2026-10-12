import { DollarSign, Store, ShoppingCart, Users, CirclePlus } from "lucide-react"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "../../../../components/dashboard/products/StatCard";
import { ProductTable } from "../../../../components/dashboard/products/ProductTable";
import { useNavigate } from "react-router-dom";

const productActions = [
  { label: "View Product", key: "view" },
  { label: "Edit Product", key: "edit" },
  { label: "Delete Product", key: "delete", danger: true },
];

const productColumns = [
  { key: "checkbox", type: "checkbox" },
  { key: "id", label: "Product ID" },
  { key: "product", label: "Product" },
  { key: "price", label: "Price" },
  { key: "category", label: "Category" },
  { key: "stock", label: "Stock" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date Added" },
  { key: "actions", type: "actions", actions: productActions },
];

const products = [
  {
    id: "PRD-001",
    product: "Laptop Stand",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=50&h=50&fit=crop&crop=center",
    price: "$320.00",
    category: "Electronics",
    stock: "25",
    status: "Active",
    date: "Sep 15, 2023",
  },
  {
    id: "PRD-002",
    product: "Portable Charger",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=50&h=50&fit=crop&crop=center",
    price: "$80.00",
    category: "Electronics",
    stock: "42",
    status: "Active",
    date: "Oct 09, 2023",
  },
  {
    id: "PRD-003",
    product: "USB Hub",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=50&h=50&fit=crop&crop=center",
    price: "$60.00",
    category: "Electronics",
    stock: "18",
    status: "Low Stock",
    date: "Nov 21, 2023",
  },
  {
    id: "PRD-004",
    product: "Wireless Earbuds",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=50&h=50&fit=crop&crop=center",
    price: "$120.00",
    category: "Electronics",
    stock: "0",
    status: "Out of Stock",
    date: "May 05, 2024",
  },
  {
    id: "PRD-005",
    product: "Smart Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=50&h=50&fit=crop&crop=center",
    price: "$299.00",
    category: "Electronics",
    stock: "15",
    status: "Active",
    date: "Mar 10, 2024",
  },
  {
    id: "PRD-006",
    product: "Mechanical Keyboard",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=50&h=50&fit=crop&crop=center",
    price: "$149.00",
    category: "Electronics",
    stock: "8",
    status: "Low Stock",
    date: "Jun 23, 2023",
  },
];

export const ProductList = () => {
  const navigate = useNavigate();

  const handleAction = (action, row) => {
    if (action.key === "view") navigate(`/dashboard/products/${row.id}`);
    if (action.key === "edit") navigate(`/dashboard/products/${row.id}/edit`);
    if (action.key === "delete") console.log("Deleting product:", row);
  };

  const handleAddProduct = () => {
    navigate("/dashboard/products/add");
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex flex-col sm:flex-row justify-between max-w-7xl py-4 lg:py-6 px-2 sm:px-4 lg:px-8 gap-4">
          <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">Products</h1>
          <div className="flex items-center gap-3">
            <Button
              className="bg-violet-600 hover:bg-violet-700 text-white text-sm sm:text-base rounded-xl px-5"
              onClick={handleAddProduct}
            >
              <CirclePlus className="h-4 w-4" />
              <span className="hidden sm:inline ml-2">Add Product</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="p-3 lg:p-6">
        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Sales"
            value="$284,590"
            change="+12.5%"
            changeType="increase"
            icon={DollarSign}
            description="Revenue across all vendors"
          />
          <StatCard
            title="Number of Sales"
            value="12,156"
            change="+8.2%"
            changeType="increase"
            icon={Store}
            description="Verified active sellers"
          />
          <StatCard
            title="Total Orders"
            value="12,847"
            change="+21.1%"
            changeType="increase"
            icon={ShoppingCart}
            description="Orders this month"
          />
          <StatCard
            title="Customers"
            value="8,549"
            change="-2.4%"
            changeType="decrease"
            icon={Users}
            description="Registered users"
          />
        </div>

        <div className="grid gap-4 lg:gap-6 grid-cols-1 mt-4 max-w-7xl mx-auto">
          <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <ProductTable columns={productColumns} data={products} onAction={handleAction} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductList;