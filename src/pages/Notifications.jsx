import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationItem } from "@/components/dashboard/notifications/NotificationItem";
import { 
  ArrowLeft,
  Bell,
  Package,
  MessageCircle,
  DollarSign,
  AlertTriangle,
  Star,
  TrendingUp,
  CheckCircle,
  XCircle
} from "lucide-react";

// Sample notification data for buyers with escrow functionality
const AVATARS = [
  "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop",
];

const todayNotifications = [
  {
    id: "b1",
    type: "order",
    title: "Order #1243 shipped",
    body: "Your order has been shipped. Please confirm receipt when you receive it.",
    source: "Orders",
    actor: null,
    date: new Date(Date.now() - 3 * 60 * 1000), 
    unread: true,
    pinned: false,
    tags: ["Action Required"],
    actionRequired: true,
    orderId: "1243"
  },
  {
    id: "b2",
    type: "message",
    title: "New message from seller",
    body: "TechStore Inc. sent you a message about your order",
    source: "Messages",
    actor: { name: "TechStore Inc.", avatar: AVATARS[1] },
    date: new Date(Date.now() - 2 * 3600 * 1000), 
    unread: true,
    pinned: false,
    tags: ["Urgent"],
  },
  {
    id: "b3",
    type: "promotion",
    title: "Special offer for you",
    body: "Get 20% off on your next purchase with code WELCOME20",
    source: "Promotions",
    actor: null,
    date: new Date(Date.now() - 4 * 3600 * 1000), 
    unread: true,
    pinned: false,
    tags: ["Offer"],
  },
];

const yesterdayNotifications = [
  {
    id: "b4",
    type: "order",
    title: "Confirm receipt for order #1242",
    body: "Please confirm you've received your order to release payment to seller",
    source: "Orders",
    actor: null,
    date: new Date(Date.now() - 22 * 3600 * 1000),
    unread: false,
    pinned: false,
    tags: ["Escrow", "Action Required"],
    actionRequired: true,
    orderId: "1242"
  },
  {
    id: "b5",
    type: "review",
    title: "Leave a review",
    body: "How was your experience with Wireless Headphones?",
    source: "Reviews",
    actor: null,
    date: new Date(Date.now() - 25 * 3600 * 1000), 
    unread: false,
    pinned: false,
    tags: ["Feedback"],
  },
];

const earlierNotifications = [
  {
    id: "b6",
    type: "payout",
    title: "Refund processed",
    body: "Your refund for order #1239 has been processed",
    source: "Payments",
    actor: null,
    date: new Date(Date.now() - 3 * 86400 * 1000), 
    unread: false,
    pinned: false,
    tags: ["Refund"],
  },
  {
    id: "b7",
    type: "alert",
    title: "Security alert",
    body: "New login detected from a different device",
    source: "Security",
    actor: null,
    date: new Date(Date.now() - 4 * 86400 * 1000), 
    unread: false,
    pinned: false,
    tags: ["Security"],
  },
];

const BuyerNotification = () => {
  const [todayItems, setTodayItems] = useState(todayNotifications);
  const [yesterdayItems, setYesterdayItems] = useState(yesterdayNotifications);
  const [earlierItems, setEarlierItems] = useState(earlierNotifications);

  const onItemChange = (id, patch, section) => {
    if (section === 'today') {
      setTodayItems(prev => prev.map(n => n.id === id ? { ...n, ...patch } : n));
    } else if (section === 'yesterday') {
      setYesterdayItems(prev => prev.map(n => n.id === id ? { ...n, ...patch } : n));
    } else if (section === 'earlier') {
      setEarlierItems(prev => prev.map(n => n.id === id ? { ...n, ...patch } : n));
    }
  };

  const markAllAsRead = () => {
    setTodayItems(prev => prev.map(n => ({ ...n, unread: false })));
    setYesterdayItems(prev => prev.map(n => ({ ...n, unread: false })));
    setEarlierItems(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleConfirmReceipt = (orderId) => {
    // This would be replaced with actual API call
    console.log(`Confirming receipt for order ${orderId}`);
    // Navigate to order confirmation page
    window.location.href = `/orders/${orderId}/action`;
  };


  const getAllItems = () => [...todayItems, ...yesterdayItems, ...earlierItems];
  const getFilteredItems = (type) => {
    const allItems = getAllItems();
    if (type === 'alert') {
      return allItems.filter(item => item.type === 'alert' || item.type === 'security');
    }
    return allItems.filter(item => item.type === type);
  };

  const filterItemsBySection = (items, type) => {
    if (type === 'alert') {
      return items.filter(item => item.type === 'alert' || item.type === 'security');
    }
    return items.filter(item => item.type === type);
  };

  const renderNotificationSection = (items, sectionName, sectionType = null) => {
    if (items.length === 0) return null;

    return (
      <div className="mb-6 sm:mb-8">
        <h3 className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2 sm:mb-3 px-1">
          {sectionName}
        </h3>
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {items.map((item, index) => (
            <div key={item.id}>
              <div className="relative">
                <NotificationItem
                  n={item}
                  onOpen={() => onItemChange(item.id, { unread: false }, sectionType)}
                  onToggleRead={() => onItemChange(item.id, { unread: !item.unread }, sectionType)}
                  onPin={() => onItemChange(item.id, { pinned: !item.pinned }, sectionType)}
                />
                {item.actionRequired && (
                  <div className="absolute bottom-3 right-3 flex gap-2">
                    <Button 
                      size="sm" 
                      className="h-8 px-2 bg-violet-600 hover:bg-violet-700 text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleConfirmReceipt(item.orderId);
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Action
                    </Button>
                 
                  </div>
                )}
              </div>
              {index < items.length - 1 && (
                <div className="border-t border-slate-100 mx-4" />
              )}
              
            </div>

            
          ))}
        </div>
      </div>
    );
  };

  const renderAllNotifications = () => {
    const hasNotifications = todayItems.length > 0 || yesterdayItems.length > 0 || earlierItems.length > 0;

    if (!hasNotifications) {
      return (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-slate-900 font-medium mb-1">No notifications</h3>
          <p className="text-slate-500 text-sm">
            You're all caught up! Check back later for updates.
          </p>
        </div>
      );
    }

    return (
      <div>
        {renderNotificationSection(todayItems, "Today", "today")}
        {renderNotificationSection(yesterdayItems, "Yesterday", "yesterday")}
        {renderNotificationSection(earlierItems, "Earlier", "earlier")}
      </div>
    );
  };

  const renderFilteredNotifications = (type, title) => {
    const todayFiltered = filterItemsBySection(todayItems, type);
    const yesterdayFiltered = filterItemsBySection(yesterdayItems, type);
    const earlierFiltered = filterItemsBySection(earlierItems, type);
    
    const hasNotifications = todayFiltered.length > 0 || yesterdayFiltered.length > 0 || earlierFiltered.length > 0;

    if (!hasNotifications) {
      return (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-slate-900 font-medium mb-1">No {title.toLowerCase()}</h3>
          <p className="text-slate-500 text-sm">
            You're all caught up! Check back later for updates.
          </p>
        </div>
      );
    }

    return (
      <div>
        {renderNotificationSection(todayFiltered, "Today", "today")}
        {renderNotificationSection(yesterdayFiltered, "Yesterday", "yesterday")}
        {renderNotificationSection(earlierFiltered, "Earlier", "earlier")}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/" className="p-2 rounded-lg hover:bg-slate-100">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
        </div>
        
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full h-auto min-h-[52px] grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2 bg-white mb-4 p-1 border border-slate-200 rounded-lg">
            <TabsTrigger value="all" className="text-xs sm:text-sm px-2 py-2 flex items-center justify-center gap-2">
              <Bell className="w-4 h-4" />
              <span>All</span>
            </TabsTrigger>
            <TabsTrigger value="order" className="text-xs sm:text-sm px-2 py-2 flex items-center justify-center gap-2">
              <Package className="w-4 h-4" />
              <span>Orders</span>
            </TabsTrigger>
            <TabsTrigger value="message" className="text-xs sm:text-sm px-2 py-2 flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" />
              <span>Messages</span>
            </TabsTrigger>
            <TabsTrigger value="alert" className="text-xs sm:text-sm px-2 py-2 flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Alerts</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <h2 className="text-base sm:text-lg font-medium text-slate-900">All Notifications</h2>
                  <Badge variant="outline" className="text-xs sm:text-sm border-0 bg-violet-600 text-white whitespace-nowrap">
                    {getAllItems().length} total
                  </Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={markAllAsRead}
                  disabled={!getAllItems().some(item => item.unread)}
                  className='border-1 border-violet-600 hover:bg-violet-600 hover:text-white w-full sm:w-auto'
                >
                  Mark all read
                </Button>
              </div>
              {renderAllNotifications()}
            </div>
          </TabsContent>

          <TabsContent value="order">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <h2 className="text-base sm:text-lg font-medium text-slate-900">Order Notifications</h2>
                  <Badge variant="outline" className="text-xs sm:text-sm border-0 bg-emerald-600 text-white whitespace-nowrap">
                    {getFilteredItems('order').length} total
                  </Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={markAllAsRead}
                  disabled={!getFilteredItems('order').some(item => item.unread)}
                  className='border-1 border-emerald-600 hover:bg-emerald-600 hover:text-white w-full sm:w-auto'
                >
                  Mark all read
                </Button>
              </div>
              {renderFilteredNotifications('order', 'Order')}
            </div>
          </TabsContent>

          <TabsContent value="message">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <h2 className="text-base sm:text-lg font-medium text-slate-900">Messages</h2>
                  <Badge variant="outline" className="text-xs sm:text-sm border-0 bg-blue-600 text-white whitespace-nowrap">
                    {getFilteredItems('message').length} total
                  </Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={markAllAsRead}
                  disabled={!getFilteredItems('message').some(item => item.unread)}
                  className='border-1 border-blue-600 hover:bg-blue-600 hover:text-white w-full sm:w-auto'
                >
                  Mark all read
                </Button>
              </div>
              {renderFilteredNotifications('message', 'Message')}
            </div>
          </TabsContent>

          <TabsContent value="alert">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <h2 className="text-base sm:text-lg font-medium text-slate-900">Alerts & Promotions</h2>
                  <Badge variant="outline" className="text-xs sm:text-sm border-0 bg-amber-600 text-white whitespace-nowrap">
                    {getFilteredItems('alert').length} total
                  </Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={markAllAsRead}
                  disabled={!getFilteredItems('alert').some(item => item.unread)}
                  className='border-1 border-amber-600 hover:bg-amber-600 hover:text-white w-full sm:w-auto'
                >
                  Mark all read
                </Button>
              </div>
              {renderFilteredNotifications('alert', 'Alert')}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default BuyerNotification;