import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ArrowLeft, 
  Package, 
  CheckCircle, 
  XCircle, 
  Camera, 
  Shield,
  Clock,
  Truck
} from "lucide-react";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [confirmationStatus, setConfirmationStatus] = useState(null);
  const [disputeReason, setDisputeReason] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);


  const orderData = {
    id: orderId,
    date: "2023-06-15",
    status: "shipped",
    total: "$89.99",
    items: [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: "$59.99",
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop"
      },
      {
        id: 2,
        name: "Phone Case",
        price: "$15.99",
        quantity: 2,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop"
      }
    ],
    seller: {
      name: "TechGadgets Store",
      rating: 4.8,
      reviews: 124
    },
    shipping: {
      method: "Standard Shipping",
      tracking: "TRK123456789",
      estimatedDelivery: "June 20, 2023"
    }
  };

  const handleConfirmReceipt = () => {
    // In a real app, this would be an API call
    console.log(`Order ${orderId} confirmed by buyer`);
    setConfirmationStatus('confirmed');
  };

  const handleReportIssue = () => {
    if (!disputeReason.trim()) {
      alert("Please provide a reason for the dispute");
      return;
    }
    // In a real app, this would be an API call
    console.log(`Dispute reported for order ${orderId}: ${disputeReason}`);
    setConfirmationStatus('disputed');
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setUploadedImages(prev => [...prev, ...newImages]);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/notifications" className="p-2 rounded-lg hover:bg-slate-100">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Order Confirmation</h1>
        </div>

        {confirmationStatus === 'confirmed' ? (
          <div className="text-center py-12 bg-white shadow-sm rounded-lg">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h2>
            <p className="text-slate-600 mb-6">
              Your confirmation has been received. Payment will be released to the seller.
            </p>
            <Link to="/">
              <Button className='text-white bg-violet-600'>Back to Home</Button>
            </Link>
          </div>
        ) : confirmationStatus === 'disputed' ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-12 h-12 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Dispute Submitted</h2>
            <p className="text-slate-600 mb-6">
              Your dispute has been submitted. Our support team will review your case and contact you shortly.
            </p>
            <Link to="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Order Summary */}
            <Card className="mb-6 bg-white border-0 shadow-sm">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Order #{orderData.id}
                    </CardTitle>
                    <CardDescription>Placed on {orderData.date}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-slate-600">Escrow Protected</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orderData.items.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-slate-900">{item.name}</h3>
                        <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-medium">{item.price}</div>
                    </div>
                  ))}
                  <div className="border-t border-slate-200 pt-4">
                    <div className="flex justify-between">
                      <span className="font-medium">Total</span>
                      <span className="font-bold">{orderData.total}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Escrow Information */}
            <Card className="mb-6 bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-slate-900 mb-1">Escrow Protection</h3>
                    <p className="text-sm text-slate-700">
                      Your payment is securely held in escrow until you confirm receipt of the item. 
                      If there are any issues with your order, please report them before confirming.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Confirmation Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Confirm Receipt */}
              <Card className="border-green-200 hover:border-green-300 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    Confirm Receipt
                  </CardTitle>
                  <CardDescription>
                    I have received the item as described and am satisfied with my purchase.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 mb-4">
                    By confirming, you release the payment to the seller. This action cannot be undone.
                  </p>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={handleConfirmReceipt}
                  >
                    Confirm Receipt & Release Payment
                  </Button>
                </CardContent>
              </Card>

              {/* Report Issue */}
              <Card className="border-amber-200 hover:border-amber-300 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-700">
                    <XCircle className="w-5 h-5" />
                    Report Issue
                  </CardTitle>
                  <CardDescription>
                    I have an issue with this order and need assistance.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="dispute-reason" className="text-sm font-medium text-slate-700">
                        Describe the issue
                      </Label>
                      <Textarea 
                        id="dispute-reason"
                        placeholder="Please describe the problem with your order..."
                        value={disputeReason}
                        onChange={(e) => setDisputeReason(e.target.value)}
                        className="mt-1 border-gray-300"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium text-slate-700 mb-2 block">
                        Upload evidence (optional)
                      </Label>
                      <div className="flex items-center gap-2">
                        <Input 
                          type="file" 
                          accept="image/*" 
                          multiple 
                          onChange={handleImageUpload}
                          className="hidden" 
                          id="image-upload"
                        />
                        <Label 
                          htmlFor="image-upload" 
                          className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer text-sm"
                        >
                          <Camera className="w-4 h-4" />
                          Add Photos
                        </Label>
                      </div>
                      
                      {uploadedImages.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {uploadedImages.map((img, index) => (
                            <img 
                              key={index} 
                              src={img} 
                              alt="Uploaded evidence" 
                              className="w-16 h-16 rounded-lg object-cover border border-slate-200"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full border-amber-600 text-amber-600 hover:bg-amber-50"
                      onClick={handleReportIssue}
                    >
                      Report Issue & Contact Support
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Shipping Information */}
            <Card className="mt-6 bg-white border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Method</p>
                    <p className="font-medium">{orderData.shipping.method}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Tracking</p>
                    <p className="font-medium">{orderData.shipping.tracking}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Est. Delivery</p>
                    <p className="font-medium">{orderData.shipping.estimatedDelivery}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  );
};

export default OrderConfirmation;