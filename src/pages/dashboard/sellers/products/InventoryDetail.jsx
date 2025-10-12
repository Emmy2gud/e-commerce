import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Package, 
  AlertTriangle,
  Calendar,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const InventoryDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock inventory data - in a real app, this would come from an API
  const inventory = {
    id: "INV-101",
    product: "Laptop Stand",
    sku: "TECH-PRD-001",
    barcode: "123456789012",
    currentStock: 129,
    reservedStock: 5,
    availableStock: 124,
    lowStockAlert: 10,
    status: "In Stock",
    lastUpdated: "Oct 12, 2024",
    dateAdded: "Sep 15, 2023",
    trackQuantity: true,
    continueSellingWhenOutOfStock: false,
    stockHistory: [
      { date: "Oct 12, 2024", change: "+20", reason: "Restocked" },
      { date: "Oct 5, 2024", change: "-15", reason: "Sold" },
      { date: "Sep 30, 2024", change: "-6", reason: "Sold" },
      { date: "Sep 25, 2024", change: "+50", reason: "Restocked" },
      { date: "Sep 20, 2024", change: "-20", reason: "Sold" }
    ]
  };

  const handleEditInventory = () => {
    // Navigate to edit inventory page
    navigate(`/dashboard/products/inventory/${id}/edit`);
  };

  const handleDeleteInventory = () => {
    // Handle inventory deletion
    console.log("Delete inventory:", id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/dashboard/products/inventory")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Inventory
          </button>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleEditInventory}
              className="flex items-center gap-2"
            >
              <Edit size={16} />
              Edit Inventory
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteInventory}
              className="flex items-center gap-2"
            >
              <Trash2 size={16} />
              Delete
            </Button>
          </div>
        </div>

        {/* Inventory Overview */}
        <Card className="mb-6 border-0 shadow-sm">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  {inventory.product}
                </h1>
                <p className="text-muted-foreground">
                  SKU: {inventory.sku} | Barcode: {inventory.barcode}
                </p>
              </div>
              <Badge 
                className={`${
                  inventory.status === "In Stock" 
                    ? "bg-green-100 text-green-800" 
                    : inventory.status === "Low Stock" 
                    ? "bg-yellow-100 text-yellow-800" 
                    : "bg-red-100 text-red-800"
                }`}
              >
                {inventory.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Current Stock</p>
                <p className="text-2xl font-bold">{inventory.currentStock}</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Available Stock</p>
                <p className="text-2xl font-bold">{inventory.availableStock}</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Reserved Stock</p>
                <p className="text-2xl font-bold">{inventory.reservedStock}</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Low Stock Alert</p>
                <p className="text-2xl font-bold">{inventory.lowStockAlert}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Details */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-2 border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Stock History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {inventory.stockHistory.map((entry, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border-b border-gray-100">
                    <div>
                      <p className="font-medium">{entry.reason}</p>
                      <p className="text-sm text-gray-500">{entry.date}</p>
                    </div>
                    <Badge 
                      className={`${
                        entry.change.startsWith('+') 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {entry.change}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Inventory Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Track Quantity</p>
                    <p className="text-sm text-gray-500">Track inventory levels</p>
                  </div>
                  <Badge 
                    className={`${
                      inventory.trackQuantity 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {inventory.trackQuantity ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Continue Selling</p>
                    <p className="text-sm text-gray-500">When out of stock</p>
                  </div>
                  <Badge 
                    className={`${
                      inventory.continueSellingWhenOutOfStock 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {inventory.continueSellingWhenOutOfStock ? "Yes" : "No"}
                  </Badge>
                </div>
                
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Date Added</p>
                  <p className="font-medium">{inventory.dateAdded}</p>
                </div>
                
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Last Updated</p>
                  <p className="font-medium">{inventory.lastUpdated}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InventoryDetail;