import React from "react";

import { HelpCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SellerShippingSettings } from "../../../../components/dashboard/profile/SellerShippingSettings";
import { SellerPaymentSettings } from "../../../../components/dashboard/profile/SellerPaymentSettings";
import { SellerNotificationSettings } from "../../../../components/dashboard/profile/SellerNotificationSettings";
import { SellerAccountSettings } from "../../../../components/dashboard/profile/SellerAccountSettings";

function SellerSetting() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="flex items-center gap-5">
          <div className="p-3.5 rounded-2xl bg-violet-100 text-violet-600">
            <Settings className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Seller Settings</h1>
            <p className="text-gray-500 mt-1">Manage your store's shipping, payment, and account preferences.</p>
          </div>
        </div>
        <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white px-6 py-6 rounded-xl shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:-translate-y-0.5 transition-all duration-300 font-semibold">
          <HelpCircle className="w-5 h-5 mr-2" />
          Get Help
        </Button>
      </header>

      <div className="space-y-8">
        <SellerShippingSettings />
        <SellerPaymentSettings />
        <SellerNotificationSettings />
        <SellerAccountSettings />
      </div>
    </div>
  );
}

export default SellerSetting;
