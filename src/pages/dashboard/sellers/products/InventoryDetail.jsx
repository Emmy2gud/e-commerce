import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  AlertTriangle,
  Calendar,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const InventoryDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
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
    navigate(`/dashboard/products/inventory/${id}/edit`);
  };

  const handleDeleteInventory = () => {
    console.log("Delete inventory:", id);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <button
          onClick={() => navigate("/dashboard/products/inventory")}
          className="flex items-center gap-2 text-gray-500 hover:text-violet-600 transition-colors font-medium group"
        >
          <div className="p-2 rounded-full bg-white shadow-sm border border-gray-100 group-hover:bg-violet-50 transition-colors">
            <ArrowLeft size={18} />
          </div>
          <span>Back to Inventory</span>
        </button>
        <div className="flex gap-3 w-full sm:w-auto">
          <Button 
            variant="outline" 
            onClick={handleEditInventory}
            className="flex-1 sm:flex-none flex items-center gap-2 h-12 px-6 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50 transition-all font-semibold"
          >
            <Edit size={16} />
            Edit Inventory
          </Button>
          <Button 
            variant="destructive" 
            onClick={handleDeleteInventory}
            className="flex-1 sm:flex-none flex items-center gap-2 h-12 px-6 rounded-xl bg-red-50 text-red-600 border-red-100 hover:bg-red-600 hover:text-white transition-all font-semibold"
          >
            <Trash2 size={16} />
            Delete
          </Button>
        </div>
      </div>

      {/* Inventory Overview */}
      <Card className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
        <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-10 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">{inventory.product}</h1>
              <p className="text-gray-400 mt-2 font-medium">
                SKU: <span className="text-gray-600">{inventory.sku}</span> &nbsp;·&nbsp; Barcode: <span className="text-gray-600">{inventory.barcode}</span>
              </p>
            </div>
            <span className={`px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider ${
              inventory.status === "In Stock" 
                ? "bg-green-100 text-green-700" 
                : inventory.status === "Low Stock" 
                ? "bg-amber-100 text-amber-700" 
                : "bg-red-100 text-red-700"
            }`}>
              {inventory.status}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Current Stock", value: inventory.currentStock },
              { label: "Available Stock", value: inventory.availableStock },
              { label: "Reserved Stock", value: inventory.reservedStock },
              { label: "Low Stock Alert", value: inventory.lowStockAlert },
            ].map((stat) => (
              <div key={stat.label} className="p-6 rounded-3xl bg-gray-50/50 border border-gray-100 text-center">
                <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">{stat.label}</p>
                <p className="text-4xl font-black text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Stock History */}
        <Card className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
            <CardTitle className="flex items-center gap-3 font-bold text-gray-900">
              <div className="p-2 rounded-xl bg-violet-50 text-violet-600">
                <BarChart3 className="w-5 h-5" />
              </div>
              Stock History
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-1">
              {inventory.stockHistory.map((entry, index) => (
                <div key={index} className="flex justify-between items-center py-4 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-bold text-gray-900">{entry.reason}</p>
                    <p className="text-sm text-gray-400 mt-0.5">{entry.date}</p>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                    entry.change.startsWith('+') 
                      ? "bg-green-100 text-green-700" 
                      : "bg-red-100 text-red-700"
                  }`}>
                    {entry.change}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Inventory Settings */}
        <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
            <CardTitle className="flex items-center gap-3 font-bold text-gray-900">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-500">
                <AlertTriangle className="w-5 h-5" />
              </div>
              Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div>
                <p className="text-sm font-bold text-gray-700">Track Quantity</p>
                <p className="text-xs text-gray-400 mt-0.5">Monitor inventory levels</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                inventory.trackQuantity ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}>
                {inventory.trackQuantity ? "Enabled" : "Disabled"}
              </span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div>
                <p className="text-sm font-bold text-gray-700">Continue Selling</p>
                <p className="text-xs text-gray-400 mt-0.5">When out of stock</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                inventory.continueSellingWhenOutOfStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}>
                {inventory.continueSellingWhenOutOfStock ? "Yes" : "No"}
              </span>
            </div>

            <div className="py-3 border-b border-gray-50">
              <div className="flex items-center gap-3 mb-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Date Added</p>
              </div>
              <p className="text-sm font-bold text-gray-900 ml-7">{inventory.dateAdded}</p>
            </div>
            
            <div className="py-3">
              <div className="flex items-center gap-3 mb-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Last Updated</p>
              </div>
              <p className="text-sm font-bold text-gray-900 ml-7">{inventory.lastUpdated}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InventoryDetail;