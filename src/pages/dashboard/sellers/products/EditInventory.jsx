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
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Inventory
          </button>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleCancel}
              className="flex items-center gap-2 border-gray-300 hover:bg-gray-100"
            >
              <X size={16} />
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white"
            >
              <Save size={16} />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Edit Inventory Form */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Edit Inventory</CardTitle>
            <CardDescription>Update the inventory details for this product</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Product Information */}
              <div className="space-y-4">
                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Product Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="product">Product Name</Label>
                      <Input
                        id="product"
                        name="product"
                        value={inventoryData.product}
                        readOnly
                        className="border-gray-300 bg-gray-100"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="sku">SKU</Label>
                        <Input
                          id="sku"
                          name="sku"
                          value={inventoryData.sku}
                          readOnly
                          className="border-gray-300 bg-gray-100"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="barcode">Barcode</Label>
                        <Input
                          id="barcode"
                          name="barcode"
                          value={inventoryData.barcode}
                          readOnly
                          className="border-gray-300 bg-gray-100"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Stock Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentStock">Current Stock</Label>
                      <Input
                        id="currentStock"
                        name="currentStock"
                        type="number"
                        value={inventoryData.currentStock}
                        onChange={handleInputChange}
                        className="border-gray-300 focus:ring-violet-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lowStockAlert">Low Stock Alert</Label>
                      <Input
                        id="lowStockAlert"
                        name="lowStockAlert"
                        type="number"
                        value={inventoryData.lowStockAlert}
                        onChange={handleInputChange}
                        className="border-gray-300 focus:ring-violet-500"
                      />
                      <p className="text-sm text-gray-500">You'll get notified when stock reaches this level</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Inventory Options */}
              <div className="space-y-4">
                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Inventory Options</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <Label className="font-medium">Track Quantity</Label>
                        <p className="text-sm text-gray-500">Track quantity for this product</p>
                      </div>
                      <Switch
                        name="trackQuantity"
                        checked={inventoryData.trackQuantity}
                        onCheckedChange={(checked) => handleInputChange({ target: { name: 'trackQuantity', type: 'checkbox', checked } })}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <Label className="font-medium">Continue Selling When Out of Stock</Label>
                        <p className="text-sm text-gray-500">Allow customers to purchase even when stock is 0</p>
                      </div>
                      <Switch
                        name="continueSellingWhenOutOfStock"
                        checked={inventoryData.continueSellingWhenOutOfStock}
                        onCheckedChange={(checked) => handleInputChange({ target: { name: 'continueSellingWhenOutOfStock', type: 'checkbox', checked } })}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Stock History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Initial Stock</span>
                        <span className="font-medium">150</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Sold</span>
                        <span className="font-medium">21</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Returns</span>
                        <span className="font-medium">0</span>
                      </div>
                      <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
                        <span>Current Stock</span>
                        <span className="font-medium">{inventoryData.currentStock}</span>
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

export default EditInventory;