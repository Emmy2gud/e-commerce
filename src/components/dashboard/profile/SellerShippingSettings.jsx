import React from "react";
import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { SettingRow } from "../settings/SettingRow";
import ToggleSwitch from "../ui/ToggleSwitch";
import NumberInput from "../ui/NumberInput";

export const SellerShippingSettings = () => (
  <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
    <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
      <CardTitle className="flex items-center gap-3 text-lg font-bold text-gray-900">
        <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
          <Truck className="w-5 h-5" />
        </div>
        Shipping & Fulfillment
      </CardTitle>
      <p className="text-sm text-gray-500 mt-1">
        Configure your shipping methods and delivery policies.
      </p>
    </CardHeader>
    <CardContent className="space-y-0 divide-y divide-gray-50 px-8">
      
      <SettingRow
        label="Local Pickup"
        hint="Allow customers to pick up orders from your location"
      >
        <div className="float-end items-center justify-between">
          <ToggleSwitch name="local_pickup_enabled" />
        </div>
      </SettingRow>

      <SettingRow
        label="Seller Courier"
        hint="Use your own delivery service"
      >
        <div className="float-end items-center justify-between">
          <ToggleSwitch name="seller_courier_enabled" />
        </div>
      </SettingRow>

      <SettingRow
        label="Default Shipping Time"
        hint="Estimated delivery time in days"
      >
        <div className="float-end items-center gap-3 w-50">
          <NumberInput 
            name="default_shipping_time" 
            min={1} 
            max={30}
            placeholder="Days" 
          />
        </div>
      </SettingRow>

      <SettingRow
        label="Accept International Orders"
        hint="Enable shipping to international destinations"
      >
        <div className="float-end items-center justify-between">
          <ToggleSwitch name="accept_international_orders" />
        </div>
      </SettingRow>

    </CardContent>
    <CardFooter className="px-8 py-4 bg-gray-50/30 text-sm text-gray-400 border-t border-gray-50">
      Configure shipping options to improve customer experience and expand your reach.
    </CardFooter>
  </Card>
);