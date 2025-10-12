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

const EditCategory = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock category data - in a real app, this would come from an API
  const [categoryData, setCategoryData] = useState({
    name: "Electronics",
    description: "Gadgets, devices, and tech accessories including smartphones, laptops, tablets, and more.",
    status: "active",
    featured: true,
    seoTitle: "Electronics - Latest Gadgets & Devices",
    seoDescription: "Shop the latest electronics including smartphones, laptops, tablets, and accessories at competitive prices.",
    metaKeywords: "electronics, gadgets, devices, tech, smartphones, laptops"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCategoryData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSwitchChange = (name) => {
    setCategoryData(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleSave = () => {
    // Save category data
    console.log("Saving category:", categoryData);
    // Navigate back to category detail or list
    navigate(`/admin/categories/${id}`);
  };

  const handleCancel = () => {
    // Navigate back to category detail
    navigate(`/admin/categories/${id}`);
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
            Back to Category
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

        {/* Edit Category Form */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Edit Category</CardTitle>
            <CardDescription>Update the details for this product category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Category Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={categoryData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Electronics, Fashion"
                    className="border-gray-300 focus:ring-violet-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={categoryData.description}
                    onChange={handleInputChange}
                    placeholder="Brief description of the category"
                    className="min-h-[120px] border-gray-300 focus:ring-violet-500"
                  />
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <Label htmlFor="featured" className="font-medium">Featured Category</Label>
                    <p className="text-sm text-gray-500">Display this category prominently</p>
                  </div>
                  <Switch
                    id="featured"
                    checked={categoryData.featured}
                    onCheckedChange={() => handleSwitchChange("featured")}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select 
                    value={categoryData.status} 
                    onValueChange={(value) => setCategoryData(prev => ({...prev, status: value}))}
                  >
                    <SelectTrigger className="border-gray-300 focus:ring-violet-500">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* SEO Information */}
              <div className="space-y-4">
                <Card className="border-0 bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">SEO Information</CardTitle>
                    <CardDescription>Optimize this category for search engines</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="seoTitle">SEO Title</Label>
                      <Input
                        id="seoTitle"
                        name="seoTitle"
                        value={categoryData.seoTitle}
                        onChange={handleInputChange}
                        placeholder="Category page title for search engines"
                        className="border-gray-300 focus:ring-violet-500"
                      />
                      <p className="text-xs text-gray-500">
                        {categoryData.seoTitle.length}/60 characters
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="seoDescription">SEO Description</Label>
                      <Textarea
                        id="seoDescription"
                        name="seoDescription"
                        value={categoryData.seoDescription}
                        onChange={handleInputChange}
                        placeholder="Brief description for search engine results"
                        className="min-h-[100px] border-gray-300 focus:ring-violet-500"
                      />
                      <p className="text-xs text-gray-500">
                        {categoryData.seoDescription.length}/160 characters
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="metaKeywords">Meta Keywords</Label>
                      <Input
                        id="metaKeywords"
                        name="metaKeywords"
                        value={categoryData.metaKeywords}
                        onChange={handleInputChange}
                        placeholder="Comma-separated keywords"
                        className="border-gray-300 focus:ring-violet-500"
                      />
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

export default EditCategory;