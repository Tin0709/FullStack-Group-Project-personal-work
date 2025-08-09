import { Routes, Route, Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Protected from "./components/Protected.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import RegisterCustomer from "./pages/RegisterCustomer.jsx";
import RegisterVendor from "./pages/RegisterVendor.jsx";
import RegisterShipper from "./pages/RegisterShipper.jsx";
import MyAccount from "./pages/MyAccount.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import VendorProducts from "./pages/VendorProducts.jsx";
import VendorAddProduct from "./pages/VendorAddProduct.jsx";
import ShipperOrders from "./pages/ShipperOrders.jsx";
import About from "./pages/About.jsx";
import Privacy from "./pages/Privacy.jsx";
import Help from "./pages/Help.jsx";
import NotFound from "./pages/NotFound.jsx";

function Layout(){
  return (
    <>
      <Header />
      <main style={{minHeight:"calc(100vh - 64px - 84px)"}}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App(){
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />

        {/* Register */}
        <Route path="register">
          <Route path="customer" element={<RegisterCustomer />} />
          <Route path="vendor" element={<RegisterVendor />} />
          <Route path="shipper" element={<RegisterShipper />} />
        </Route>

        {/* Customer */}
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />

        {/* Protected routes (we’ll add role-based checks later) */}
        <Route
          path="account"
          element={<Protected><MyAccount /></Protected>}
        />
        <Route
          path="vendor/products"
          element={<Protected /* roles={['vendor']} */><VendorProducts /></Protected>}
        />
        <Route
          path="vendor/products/new"
          element={<Protected /* roles={['vendor']} */><VendorAddProduct /></Protected>}
        />
        <Route
          path="shipper/orders"
          element={<Protected /* roles={['shipper']} */><ShipperOrders /></Protected>}
        />

        {/* Static */}
        <Route path="about" element={<About />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="help" element={<Help />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
