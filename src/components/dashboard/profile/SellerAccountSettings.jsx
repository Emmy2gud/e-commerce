import React, { useState } from "react";
import { Shield, Eye, EyeOff } from "lucide-react";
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

export const SellerAccountSettings = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Card className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <CardHeader className="border-b border-gray-50 bg-gray-50/50 px-8 py-6">
        <CardTitle className="flex items-center gap-3 text-lg font-bold text-gray-900">
          <div className="p-2 rounded-xl bg-violet-50 text-violet-600">
            <Shield className="w-5 h-5" />
          </div>
          Account Security
        </CardTitle>
        <p className="text-sm text-gray-500 mt-1">
          Manage your account credentials and security settings.
        </p>
      </CardHeader>
      <CardContent className="space-y-0 divide-y divide-gray-50 px-8">
        
        <SettingRow
          label="Change Email"
          hint="Email address for your seller account"
        >
          <div className="flex items-center gap-3">
            <Input 
              defaultValue="seller@example.com" 
              className="flex-1 h-11 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10" 
              type="email"
            />
            <Button variant="outline" className="h-11 px-5 rounded-xl border-violet-200 text-violet-700 hover:bg-violet-50 font-semibold">
              Change
            </Button>
          </div>
        </SettingRow>

        <SettingRow
          label="Current Password"
          hint="Enter your current password to make changes"
        >
          <div className="flex items-center gap-3">
            <Input 
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Enter current password" 
              className="flex-1 h-11 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
            />
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className="h-11 w-11 rounded-xl border-gray-200 hover:bg-gray-50"
            >
              {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
        </SettingRow>

        <SettingRow
          label="New Password"
          hint="Use at least 8 characters with a mix of letters, numbers and symbols"
        >
          <div className="flex items-center gap-3">
            <Input 
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter new password" 
              className="flex-1 h-11 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
            />
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="h-11 w-11 rounded-xl border-gray-200 hover:bg-gray-50"
            >
              {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
        </SettingRow>

        <SettingRow
          label="Confirm New Password"
          hint="Re-enter your new password to confirm"
        >
          <div className="flex items-center gap-3">
            <Input 
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password" 
              className="flex-1 h-11 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500/10"
            />
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="h-11 w-11 rounded-xl border-gray-200 hover:bg-gray-50"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
        </SettingRow>

        <div className="py-6">
          <Button className="h-11 px-8 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-violet-100 hover:shadow-violet-200 hover:-translate-y-0.5 transition-all duration-300">
            Update Password
          </Button>
        </div>



      </CardContent>

    </Card>
  );
};