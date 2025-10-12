import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Package, 
  Tag, 
  DollarSign, 
  ShoppingCart, 
  Eye,
  TrendingUp,
  Calendar,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock product data - in a real app, this would come from an API
  const product = {
    id: "PRD-001",
    name: "Premium Laptop Stand with Adjustable Height",
    price: "$320.00",
    originalPrice: "$399.00",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop",
    category: "Electronics",
    brand: "TechGear",
    stock: 25,
    status: "Active",
    dateAdded: "Sep 15, 2023",
    lastUpdated: "Oct 12, 2024",
    description: "Ergonomic laptop stand with adjustable height settings for optimal viewing comfort. Made from premium aluminum with non-slip silicone pads to protect your device.",
    sku: "TECH-PRD-001",
    weight: "1.2 kg",
    dimensions: "30 x 20 x 15 cm",
    sales: 142,
    revenue: "$45,440",
    rating: 4.8,
    reviews: 87,
    vendor: "TechGadgets Store",
    vendorEmail: "contact@techgadgets.com"
  };

  const handleEditProduct = () => {
    // Navigate to edit product page
    navigate(`/admin/products/${id}/edit`);
  };

  const handleDeleteProduct = () => {
    // Handle product deletion
    console.log("Delete product:", id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/admin/products")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Products
          </button>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleEditProduct}
              className="flex items-center gap-2 bg-violet-600 text-white"
            >
              <Edit size={16} />
              Edit Product
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteProduct}
              className="flex items-center gap-2"
            >
              <Trash2 size={16} />
              Delete
            </Button>
          </div>
        </div>

        {/* Product Overview */}
        <Card className="mb-6 border-0 shadow-sm bg-white">
          <CardContent className="p-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Product Image */}
              <div className="lg:col-span-1">
                <div className="aspect-square bg-gradient-to-br from-muted/30 to-muted/10 rounded-2xl overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <Badge 
                      className={`${
                        product.status === "Active" 
                          ? "bg-green-100 text-green-800" 
                          : product.status === "Low Stock" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.status}
                    </Badge>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h1>
                  <p className="text-muted-foreground">
                    {product.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Price</p>
                    <p className="font-semibold text-lg">{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-sm text-gray-500 line-through">
                        {product.originalPrice}
                      </p>
                    )}
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Stock</p>
                    <p className="font-semibold text-lg">{product.stock}</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Sales</p>
                    <p className="font-semibold text-lg">{product.sales}</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Rating</p>
                    <p className="font-semibold text-lg">{product.rating}/5</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">SKU</p>
                    <p className="font-medium">{product.sku}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Brand</p>
                    <p className="font-medium">{product.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date Added</p>
                    <p className="font-medium">{product.dateAdded}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Last Updated</p>
                    <p className="font-medium">{product.lastUpdated}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Details */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-2 border-0 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Sales Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ShoppingCart className="w-5 h-5 text-violet-600" />
                    <h3 className="font-semibold">Total Sales</h3>
                  </div>
                  <p className="text-2xl font-bold">{product.sales}</p>
                  <p className="text-sm text-green-600">+12% from last month</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5 text-violet-600" />
                    <h3 className="font-semibold">Revenue</h3>
                  </div>
                  <p className="text-2xl font-bold">{product.revenue}</p>
                  <p className="text-sm text-green-600">+8% from last month</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-5 h-5 text-violet-600" />
                    <h3 className="font-semibold">Views</h3>
                  </div>
                  <p className="text-2xl font-bold">1,240</p>
                  <p className="text-sm text-green-600">+15% from last month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Store Name</p>
                  <p className="font-medium">{product.vendor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Contact</p>
                  <p className="font-medium text-blue-600">{product.vendorEmail}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rating</p>
                  <p className="font-medium">4.7/5 (128 reviews)</p>
                </div>
                <Button variant="outline" className="w-full mt-2 border-gray-300 hover:bg-violet-600 hover:text-white">
                  View Store
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Specifications */}
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Product Specifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-500">Weight</p>
                <p className="font-medium">{product.weight}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Dimensions</p>
                <p className="font-medium">{product.dimensions}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Reviews</p>
                <p className="font-medium">{product.reviews} reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProductDetail;