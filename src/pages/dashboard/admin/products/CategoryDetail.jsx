import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Package, 
  Tag, 
  Calendar,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CategoryDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock category data - in a real app, this would come from an API
  const category = {
    id: "CAT-001",
    name: "Electronics",
    description: "Gadgets, devices, and tech accessories including smartphones, laptops, tablets, and more.",
    dateCreated: "Sep 15, 2023",
    lastUpdated: "Oct 12, 2024",
    totalProducts: 120,
    activeProducts: 112,
    status: "Active",
    featured: true,
    seoTitle: "Electronics - Latest Gadgets & Devices",
    seoDescription: "Shop the latest electronics including smartphones, laptops, tablets, and accessories at competitive prices.",
    products: [
      {
        id: "PRD-001",
        name: "Premium Laptop Stand",
        price: "$320.00",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop",
        stock: 25,
        sales: 142
      },
      {
        id: "PRD-002",
        name: "Portable Charger",
        price: "$80.00",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=100&h=100&fit=crop",
        stock: 42,
        sales: 87
      },
      {
        id: "PRD-005",
        name: "Smart Watch",
        price: "$299.00",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop",
        stock: 15,
        sales: 64
      }
    ]
  };

  const handleEditCategory = () => {
    // Navigate to edit category page
    navigate(`/admin/categories/${id}/edit`);
  };

  const handleDeleteCategory = () => {
    // Handle category deletion
    console.log("Delete category:", id);
  };

  const handleViewProduct = (productId) => {
    // Navigate to product detail page
    navigate(`/admin/products/${productId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/admin/categories")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Categories
          </button>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleEditCategory}
              className="flex items-center gap-2 bg-violet-600 border-0 text-white"
            >
              <Edit size={16} />
              Edit Category
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteCategory}
              className="flex items-center gap-2"
            >
              <Trash2 size={16} />
              Delete
            </Button>
          </div>
        </div>

        {/* Category Overview */}
        <Card className="mb-6 border-0 shadow-sm bg-white">
          <CardContent className="p-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Category Icon/Placeholder */}
              <div className="lg:col-span-1">
                <div className="aspect-square bg-gradient-to-br from-violet-100 to-violet-200 rounded-2xl flex items-center justify-center">
                  <Tag className="w-16 h-16 text-violet-600" />
                </div>
              </div>

              {/* Category Details */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <Badge 
                      className={`${
                        category.status === "Active" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {category.status}
                    </Badge>
                    {category.featured && (
                      <Badge className="bg-violet-100 text-violet-800">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h1>
                  <p className="text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Total Products</p>
                    <p className="font-semibold text-lg">{category.totalProducts}</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Active Products</p>
                    <p className="font-semibold text-lg">{category.activeProducts}</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Date Created</p>
                    <p className="font-semibold text-lg">{category.dateCreated}</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Last Updated</p>
                    <p className="font-semibold text-lg">{category.lastUpdated}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SEO Information */}
        <Card className="mb-6 border-0 shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              SEO Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">SEO Title</p>
                <p className="font-medium">{category.seoTitle}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">SEO Description</p>
                <p className="font-medium">{category.seoDescription}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Products in Category */}
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Top Products in {category.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {category.products.map((product) => (
                <div 
                  key={product.id} 
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleViewProduct(product.id)}
                >
                  <div className="flex gap-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-lg font-bold text-violet-600">{product.price}</p>
                      <div className="flex justify-between mt-2 text-sm">
                        <span className="text-gray-500">Stock: {product.stock}</span>
                        <span className="text-gray-500">Sales: {product.sales}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4 bg-violet-600 border-0 text-white"
              onClick={() => navigate(`/admin/products?category=${category.id}`)}
            >
              View All Products in {category.name}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CategoryDetail;