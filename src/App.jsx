// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import AppLayout from "./components/layouts/AppLayout";
import DashBoardLayout from "./components/layouts/DashBoardLayout";
import DashBoard from "./pages/dashboard/DashBoard";
import AddProduct from "./pages/dashboard/sellers/products/AddProduct";
import ProductList from "./pages/dashboard/sellers/products/ProductList";
import ProductDetail from "./pages/dashboard/sellers/products/ProductDetail";
import EditProduct from "./pages/dashboard/sellers/products/EditProduct";
import InventoryDetail from "./pages/dashboard/sellers/products/InventoryDetail";
import EditInventory from "./pages/dashboard/sellers/products/EditInventory";
import OrderList from "./pages/dashboard/sellers/orders/OrderList";
import Reviews from "./pages/dashboard/sellers/products/Reviews";
import Inventory from "./pages/dashboard/sellers/products/Inventory";
import Payouts from "./pages/dashboard/sellers/sales/Payouts";
import Transactions from "./pages/dashboard/sellers/sales/Transactions";
import AllProducts from "./pages/dashboard/admin/products/AllProducts";
import ProductDetailAdmin from "./pages/dashboard/admin/products/ProductDetail";
import ProductEditAdmin from "./pages/dashboard/admin/products/ProductEdit";
import CategoryDetail from "./pages/dashboard/admin/products/CategoryDetail";
import EditCategory from "./pages/dashboard/admin/products/EditCategory";
import AdminTransactions from "./pages/dashboard/admin/finance/AdminTransactions";
import AdminPayouts from "./pages/dashboard/admin/finance/AdminPayouts";
import Earnings from "./pages/dashboard/admin/finance/Earnings";
import ViewCategory from "./pages/dashboard/admin/products/ViewCategory";
import AddCategory from "./pages/dashboard/admin/products/AddCategory";
import ViewStores from "./pages/dashboard/admin/stores/ViewStores";
import StoreRequest from "./pages/dashboard/admin/stores/StoreRequest";
import AllUsers from "./pages/dashboard/admin/users/AllUsers";
import Notification from "./pages/dashboard/admin/notifications/Notification";
import Setting from "./pages/dashboard/admin/settings/Setting";
import Complaints from "./pages/dashboard/admin/complaints/Complaints";
import ComplaintDetail from "./pages/dashboard/admin/complaints/ComplaintDetail";
import StoreSetup from "./pages/StoreSetup";
import StoreSetupDemo from "./pages/StoreSetupDemo";
import BecomeSeller from "./pages/BecomeSeller";
import StoreProfile from "./pages/dashboard/sellers/store profile/StoreProfile";
import SellerNotification from "./pages/dashboard/sellers/notifications/SellerNotification";
import BuyerNotification from "./pages/Notifications";
import OrderConfirmation from "./pages/OrderConfirmation";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import CheckOut from "./pages/CheckOut";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ProductLists from "./pages/ProductLists";
import NearbyUser from "./pages/NearbyUser";
import ProductDetailPage from "./pages/ProductDetail";
import VendorStorefront from "./pages/VendorStorefront";
import SellerSetting from "./pages/dashboard/sellers/settings/SellerSettings";
import AdsDashboard, { ActiveAds, AdHistory, CreateAd } from "./pages/dashboard/sellers/ads";

class App extends React.Component {
  render() {
    return (
      <div className="App">
        <BrowserRouter>
          <Routes>
            {/* Dashboard routes inside DashboardLayout */}
            <Route path="/dashboard" element={<DashBoardLayout />}>
              <Route index element={<DashBoard />} />
              <Route path="products/add" element={<AddProduct />} />
              <Route path="products/view" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              {/* <Route path="products/:id/edit" element={<EditProduct />} /> */}
              <Route path="products/inventory" element={<Inventory />} />
              <Route path="products/inventory/:id" element={<InventoryDetail />} />
              <Route path="products/inventory/:id/edit" element={<EditInventory />} />
              <Route path="products/reviews" element={<Reviews />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="sales/payouts" element={<Payouts />} />
              <Route path="sales/transactions" element={<Transactions />} />
              <Route path="settings/notifications" element={<SellerNotification />} />
              <Route path="settings" element={<SellerSetting />} />
              <Route path="ads/create" element={<CreateAd />} />
              <Route path="ads/history" element={<AdHistory />} />
               <Route path="ads/active" element={<ActiveAds />} />


              {/* admin dashboard page */}
              <Route path="admin/products" element={<AllProducts />} />
              <Route path="admin/products/:id" element={<ProductDetailAdmin />} />
              {/* <Route path="admin/products/:id/edit" element={<ProductEditAdmin />} /> */}
              <Route path="admin/transactions" element={<AdminTransactions />} />
              <Route path="admin/payouts" element={<AdminPayouts />} />
              <Route path="admin/earnings" element={<Earnings />} />
              <Route path="admin/categories" element={<ViewCategory />} />
              <Route path="admin/categories/add" element={<AddCategory />} />
              <Route path="admin/categories/:id" element={<CategoryDetail />} />
              <Route path="admin/categories/:id/edit" element={<EditCategory />} />
              <Route path="admin/stores" element={<ViewStores />} />
              <Route path="admin/stores/requests" element={<StoreRequest />} />
              <Route path="admin/stores/profile" element={<StoreProfile />} />
              <Route path="admin/users" element={<AllUsers />} />
              <Route path="admin/settings" element={<Setting />} />
              <Route path="admin/complaints" element={<Complaints />} />
              <Route
                path="admin/complaints/:id"
                element={<ComplaintDetail />}
              />
              <Route
                path="admin/settings/notification"
                element={<Notification />}
              />
            </Route>
            
            {/* Standalone routes */}
            <Route path="/store-setup" element={<StoreSetup />} />
            <Route path="/store-demo" element={<StoreSetupDemo />} />
            
            {/* All other routes go to AppLayout - MUST BE LAST */}
            <Route path="/" element={<AppLayout />}>
              <Route index element={<Home />} />
              <Route path="profile" element={<Profile />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<CheckOut />} />
              <Route path="vendor" element={<VendorStorefront />} />
              <Route path="productlists" element={<ProductLists />} />
              <Route path="product/:id" element={<ProductDetailPage />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="location" element={<NearbyUser />} />
              <Route path="become-seller" element={<BecomeSeller />} />
              <Route path="notifications" element={<BuyerNotification />} />
              <Route path="orders/:orderId/action" element={<OrderConfirmation />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    );
  }
}

export default App;