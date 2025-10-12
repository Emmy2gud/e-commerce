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
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Product
          </button>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleCancel}
              className="flex items-center gap-2"
            >
              <X size={16} />
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700"
            >
              <Save size={16} />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Edit Product Form */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Edit Product</CardTitle>
            <CardDescription>Update the details for this product</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={productData.name}
                    onChange={handleInputChange}
                    placeholder="Product name"
                    className="border-gray-300 focus:ring-violet-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      value={productData.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="border-gray-300 focus:ring-violet-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="originalPrice">Original Price ($)</Label>
                    <Input
                      id="originalPrice"
                      name="originalPrice"
                      type="number"
                      value={productData.originalPrice}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="border-gray-300 focus:ring-violet-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={productData.description}
                    onChange={handleInputChange}
                    placeholder="Product description"
                    className="min-h-[120px] border-gray-300 focus:ring-violet-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select 
                      value={productData.category} 
                      onValueChange={(value) => setProductData(prev => ({...prev, category: value}))}
                    >
                      <SelectTrigger className="border-gray-300 focus:ring-violet-500">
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
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      name="brand"
                      value={productData.brand}
                      onChange={handleInputChange}
                      placeholder="Brand name"
                      className="border-gray-300 focus:ring-violet-500"
                    />
                  </div>
                </div>
              </div>

              {/* Inventory & Status */}
              <div className="space-y-4">
                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Inventory</CardTitle>
                    <CardDescription>Manage product stock and SKU</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="stock">Stock Quantity</Label>
                        <Input
                          id="stock"
                          name="stock"
                          type="number"
                          value={productData.stock}
                          onChange={handleInputChange}
                          placeholder="0"
                          className="border-gray-300 focus:ring-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sku">SKU</Label>
                        <Input
                          id="sku"
                          name="sku"
                          value={productData.sku}
                          onChange={handleInputChange}
                          placeholder="SKU"
                          className="border-gray-300 focus:ring-violet-500"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Status</CardTitle>
                    <CardDescription>Manage product visibility and status</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select 
                        value={productData.status} 
                        onValueChange={(value) => setProductData(prev => ({...prev, status: value}))}
                      >
                        <SelectTrigger className="border-gray-300 focus:ring-violet-500">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <Label className="font-medium">Featured Product</Label>
                        <p className="text-sm text-gray-500">Display this product prominently</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Shipping</CardTitle>
                    <CardDescription>Product weight and dimensions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          name="weight"
                          type="number"
                          step="0.1"
                          value={productData.weight}
                          onChange={handleInputChange}
                          placeholder="0.0"
                          className="border-gray-300 focus:ring-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dimensions">Dimensions</Label>
                        <Input
                          id="dimensions"
                          name="dimensions"
                          value={productData.dimensions}
                          onChange={handleInputChange}
                          placeholder="L x W x H cm"
                          className="border-gray-300 focus:ring-violet-500"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditProduct;