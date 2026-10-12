import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Save, 
  X 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

const EditInventory = () => {
  const navigate = useNavigate();
  
  // Mock inventory data - in a real app, this would come from an API
  const [inventoryData, setInventoryData] = useState({
    product: "Laptop Stand",
    currentStock: 129,
    lowStockAlert: 10,
    trackQuantity: true,
    continueSellingWhenOutOfStock: false,
    sku: "TECH-PRD-001",
    barcode: "123456789012"
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInventoryData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = () => {
    // Save inventory data
    console.log("Saving inventory:", inventoryData);
    // Navigate back to inventory list
    navigate("/dashboard/products/inventory");
  };

  const handleCancel = () => {
    // Navigate back to inventory list
    navigate("/dashboard/products/inventory");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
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
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Edit Inventory</h1>
            <p className="text-gray-500 mt-1">Update stock levels and inventory settings.</p>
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
        {/* Product Information & Stock */}
        <div className="space-y-8">
          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Product Information</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="product" className="text-sm font-semibold text-gray-700">Product Name</Label>
                <Input
                  id="product"
                  name="product"
                  value={inventoryData.product}
                  readOnly
                  className="h-12 rounded-xl border-gray-100 bg-gray-50 text-gray-500 cursor-not-allowed"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sku" className="text-sm font-semibold text-gray-700">SKU</Label>
                  <Input
                    id="sku"
                    name="sku"
                    value={inventoryData.sku}
                    readOnly
                    className="h-12 rounded-xl border-gray-100 bg-gray-50 text-gray-500 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="barcode" className="text-sm font-semibold text-gray-700">Barcode</Label>
                  <Input
                    id="barcode"
                    name="barcode"
                    value={inventoryData.barcode}
                    readOnly
                    className="h-12 rounded-xl border-gray-100 bg-gray-50 text-gray-500 cursor-not-allowed"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Stock Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currentStock" className="text-sm font-semibold text-gray-700">Current Stock</Label>
                <Input
                  id="currentStock"
                  name="currentStock"
                  type="number"
                  value={inventoryData.currentStock}
                  onChange={handleInputChange}
                  className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lowStockAlert" className="text-sm font-semibold text-gray-700">Low Stock Alert Threshold</Label>
                <Input
                  id="lowStockAlert"
                  name="lowStockAlert"
                  type="number"
                  value={inventoryData.lowStockAlert}
                  onChange={handleInputChange}
                  className="h-12 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
                />
                <p className="text-xs text-gray-400 mt-1">You'll be notified when stock reaches this level</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Options & History */}
        <div className="space-y-8">
          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Inventory Options</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/50 border border-gray-100">
                <div>
                  <p className="font-bold text-gray-800">Track Quantity</p>
                  <p className="text-sm text-gray-400 mt-0.5">Monitor stock levels for this product</p>
                </div>
                <Switch
                  name="trackQuantity"
                  checked={inventoryData.trackQuantity}
                  onCheckedChange={(checked) => handleInputChange({ target: { name: 'trackQuantity', type: 'checkbox', checked } })}
                />
              </div>
              <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/50 border border-gray-100">
                <div>
                  <p className="font-bold text-gray-800">Continue Selling Out of Stock</p>
                  <p className="text-sm text-gray-400 mt-0.5">Allow purchases even when stock is 0</p>
                </div>
                <Switch
                  name="continueSellingWhenOutOfStock"
                  checked={inventoryData.continueSellingWhenOutOfStock}
                  onCheckedChange={(checked) => handleInputChange({ target: { name: 'continueSellingWhenOutOfStock', type: 'checkbox', checked } })}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
              <CardTitle className="text-lg font-bold text-gray-900">Stock History</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-1">
                {[
                  { label: "Initial Stock", value: "150" },
                  { label: "Units Sold", value: "21" },
                  { label: "Units Returned", value: "0" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <span className="text-sm font-medium text-gray-500">{row.label}</span>
                    <span className="text-sm font-bold text-gray-900">{row.value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-3">
                  <span className="text-sm font-bold text-gray-700">Current Stock</span>
                  <span className="text-sm font-black text-violet-600">{inventoryData.currentStock}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EditInventory;