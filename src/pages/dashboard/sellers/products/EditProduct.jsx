import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Save, 
  X 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock product data - in a real app, this would come from an API
  const [productData, setProductData] = useState({
    name: "Premium Laptop Stand with Adjustable Height",
    price: "320.00",
    originalPrice: "399.00",
    description: "Ergonomic laptop stand with adjustable height settings for optimal viewing comfort. Made from premium aluminum with non-slip silicone pads to protect your device.",
    category: "Electronics",
    brand: "TechGear",
    stock: "25",
    status: "active",
    sku: "TECH-PRD-001",
    weight: "1.2",
    dimensions: "30 x 20 x 15 cm"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // Save product data
    console.log("Saving product:", productData);
    // Navigate back to product detail
    navigate(`/dashboard/products/${id}`);
  };

  const handleCancel = () => {
    // Navigate back to product detail
    navigate(`/dashboard/products/${id}`);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-500 hover:text-violet-600 transition-colors font-medium group"
          >
            <div className="p-2 rounded-full bg-white shadow-sm border border-gray-100 group-hover:bg-violet-50 transition-colors">
              <ArrowLeft size={18} />
            </div>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Edit Product</h1>
            <p className="text-gray-500 mt-1">Update the details for this product listing.</p>
          </div>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Button 
            variant="outline" 
            onClick={handleCancel}
            className="flex-1 sm:flex-none flex items-center gap-2 h-12 px-6 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50 transition-all font-semibold"
          >
            <X size={16} />
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            className="flex-1 sm:flex-none flex items-center gap-2 h-12 px-8 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:-translate-y-0.5 transition-all duration-300 font-bold"
          >
            <Save size={16} />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Basic Information */}
        <div className="space-y-8">
          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Basic Information</CardTitle>
              <CardDescription className="text-gray-500">Core product details and pricing.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Product Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={productData.name}
                  onChange={handleInputChange}
                  placeholder="Product name"
                  className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-sm font-semibold text-gray-700">Price ($)</Label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      value={productData.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="h-12 pl-10 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="originalPrice" className="text-sm font-semibold text-gray-700">Original Price ($)</Label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                    <Input
                      id="originalPrice"
                      name="originalPrice"
                      type="number"
                      value={productData.originalPrice}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="h-12 pl-10 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-semibold text-gray-700">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={productData.description}
                  onChange={handleInputChange}
                  placeholder="Product description"
                  className="min-h-[130px] rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-sm font-semibold text-gray-700">Category</Label>
                  <Select 
                    value={productData.category} 
                    onValueChange={(value) => setProductData(prev => ({...prev, category: value}))}
                  >
                    <SelectTrigger className="h-12 rounded-xl border-gray-200 focus:border-violet-500">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Fashion">Fashion</SelectItem>
                      <SelectItem value="Home & Kitchen">Home & Kitchen</SelectItem>
                      <SelectItem value="Beauty & Personal Care">Beauty & Personal Care</SelectItem>
                      <SelectItem value="Books & Media">Books & Media</SelectItem>
                      <SelectItem value="Sports & Outdoors">Sports & Outdoors</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brand" className="text-sm font-semibold text-gray-700">Brand</Label>
                  <Input
                    id="brand"
                    name="brand"
                    value={productData.brand}
                    onChange={handleInputChange}
                    placeholder="Brand name"
                    className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory & Status */}
        <div className="space-y-8">
          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Inventory</CardTitle>
              <CardDescription className="text-gray-500">Manage product stock and identifiers.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stock" className="text-sm font-semibold text-gray-700">Stock Quantity</Label>
                  <Input
                    id="stock"
                    name="stock"
                    type="number"
                    value={productData.stock}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sku" className="text-sm font-semibold text-gray-700">SKU</Label>
                  <Input
                    id="sku"
                    name="sku"
                    value={productData.sku}
                    onChange={handleInputChange}
                    placeholder="SKU"
                    className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Status & Visibility</CardTitle>
              <CardDescription className="text-gray-500">Control product availability in your store.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Publishing Status</Label>
                <Select 
                  value={productData.status} 
                  onValueChange={(value) => setProductData(prev => ({...prev, status: value}))}
                >
                  <SelectTrigger className="h-12 rounded-xl border-gray-200 focus:border-violet-500">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/50 border border-gray-100">
                <div>
                  <p className="font-bold text-gray-800">Featured Product</p>
                  <p className="text-sm text-gray-400 mt-0.5">Display this product prominently on the storefront</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Shipping</CardTitle>
              <CardDescription className="text-gray-500">Product weight and physical dimensions.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight" className="text-sm font-semibold text-gray-700">Weight (kg)</Label>
                  <Input
                    id="weight"
                    name="weight"
                    type="number"
                    step="0.1"
                    value={productData.weight}
                    onChange={handleInputChange}
                    placeholder="0.0"
                    className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dimensions" className="text-sm font-semibold text-gray-700">Dimensions</Label>
                  <Input
                    id="dimensions"
                    name="dimensions"
                    value={productData.dimensions}
                    onChange={handleInputChange}
                    placeholder="L x W x H cm"
                    className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;