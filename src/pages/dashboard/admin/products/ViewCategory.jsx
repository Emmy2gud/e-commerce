import { Link } from "react-router-dom"; 
import { useNavigate } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AdminProductTable } from "../../../../components/dashboard/products/AdminProductTable";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";

const categoryActions = [
  { label: "View Category", key: "view" },
  { label: "Edit Category", key: "edit" },
  { label: "Delete Category", key: "delete", danger: true },
];

const categoryColumns = [
  { key: "checkbox", type: "checkbox" }, 
  { key: "id", label: "Category ID" },
  { key: "name", label: "Name" },
  { key: "description", label: "Description" },
  { key: "total_products", label: "Total Products" },
  { key: "date", label: "Date Created" },
  { key: "actions", type: "actions", actions:categoryActions }, 
];

const category = [
  {
    id: "CAT-001",
    name:"Electronics",
    description:"Gadgets, devices, and tech accessories",
    total_products:"120",
    date: "Sep 15, 2023",
  },
  {
    id: "CAT-002",
    name:"Fashion",
    description:"Clothes, shoes, and accessories",
    total_products:"80",
    date: "Sep 15, 2023",
  },
  {
    id: "CAT-003",
    name:"Home & Kitchen",
    description:"Furniture, decor, and kitchen appliances",
    total_products:"65",
    date: "Nov 21, 2023",
  },
  {
    id: "CAT-004",
    name:"Beauty & Personal Care",
    description:"Skincare, makeup, and grooming products",
    total_products:"45",
    date: "May 05, 2024",
  },
  {
    id: "CAT-005",
    name:"Books & Media",
    description:"Books, music, and entertainment",
    total_products:"90",
    date: "Mar 10, 2024",
  },
  {
    id: "CAT-006",
    name:"Sports & Outdoors",
    description:"Fitness equipment and outdoor gear",
    total_products:"55",
    date: "Jun 23, 2023",
  },
];

export const ViewCategory = () => {
  const navigate=useNavigate();
  
  const handleAction = (action, row) => {
    if (action.key === "view") navigate(`/dashboard/admin/categories/${row.id}`);
    if (action.key === "edit") navigate(`/dashboard/admin/categories/${row.id}/edit`);
    if (action.key === "delete") console.log("Deleting category:", row);
  };

  const handleAddCategory = () => {
    navigate("/dashboard/admin/categories/add");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <header className="">
        <div className="mx-auto flex flex-col sm:flex-row sm:justify-between gap-4 max-w-7xl py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Product Categories</h1>
          <div className="flex items-center gap-3">
            <Button 
              className="bg-violet-600 hover:bg-violet-700 text-white"
              onClick={handleAddCategory}
            >
              <CirclePlus className="h-4 w-4" />
              <span className="ml-2">Add Category</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="p-3 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-1 mt-5">
          <AdminProductTable 
            title='Categories List' 
            description='View and manage all product categories.' 
            columns={categoryColumns} 
            data={category} 
            onAction={handleAction}
          />
        </div>
      </main>
    </div>
  );
};

export default ViewCategory;