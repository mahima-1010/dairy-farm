import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

/* CUSTOMER COMPONENTS */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import IntroSection from "./components/IntroSection";
import ProductsPreview from "./components/ProductsPreview";
import QualitySection from "./components/QualitySection";
import WhyChooseUs from "./components/WhyChooseUs";

import About from "./components/About";
import RecognitionAwards from "./components/RecognitionAwards";
import MediaNews from "./components/MediaNews";
import Login from "./components/Login";
import Register from "./components/Register";
import MyAccount from "./components/MyAccount";
import Contact from "./components/Contact";

import ExploreProducts from "./components/ExploreProducts";
import DairyProducts from "./components/DairyProducts";
import CattleFeed from "./components/CattleFeed";
import Fertilizer from "./components/Fertilizer";

import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";

import MyOrders from "./components/MyOrders";
import OrderDetails from "./components/OrderDetails"; // 👈 this will become tracking page

/* ADMIN IMPORTS */
import AdminLayout from "./admin/components/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Products from "./admin/pages/Products";
import Orders from "./admin/pages/Orders";
import AdminLogin from "./admin/pages/AdminLogin";


function Home() {
  return (
    <>
      <IntroSection />
      <ProductsPreview />
      <QualitySection />
      <WhyChooseUs />
    </>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}


/* CUSTOMER ROUTES */
function AnimatedRoutes() {

  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />

        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/media-news" element={<PageWrapper><MediaNews /></PageWrapper>} />
        <Route path="/recognition-awards" element={<PageWrapper><RecognitionAwards /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />

        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />

        <Route path="/products" element={<PageWrapper><ExploreProducts /></PageWrapper>} />
        <Route path="/products/dairy" element={<PageWrapper><DairyProducts /></PageWrapper>} />
        <Route path="/products/cattle-feed" element={<PageWrapper><CattleFeed /></PageWrapper>} />
        <Route path="/products/fertilizer" element={<PageWrapper><Fertilizer /></PageWrapper>} />

        <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <PageWrapper>
                <Checkout />
              </PageWrapper>
            </ProtectedRoute>
          }
        />

        {/* ORDER SUCCESS */}
        <Route
          path="/order-success/:id"
          element={<PageWrapper><OrderSuccess /></PageWrapper>}
        />

        {/* MY ORDERS */}
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <PageWrapper>
                <MyOrders />
              </PageWrapper>
            </ProtectedRoute>
          }
        />

        {/* 🔥 ORDER TRACKING (UPDATED) */}
        <Route
          path="/order/:id"
          element={
            <ProtectedRoute>
              <PageWrapper>
                <OrderDetails />  {/* 👈 THIS will show tracking */}
              </PageWrapper>
            </ProtectedRoute>
          }
        />

        {/* ACCOUNT */}
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <PageWrapper>
                <MyAccount />
              </PageWrapper>
            </ProtectedRoute>
          }
        />

      </Routes>
    </AnimatePresence>
  );
}


/* ADMIN ROUTES */
function AdminRoutes() {
  return (
    <Routes>

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin" element={<AdminLayout />}>

        <Route index element={<Navigate to="dashboard" />} />

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="orders" element={<Orders />} />

      </Route>

    </Routes>
  );
}


/* MAIN APP */
function AppWrapper() {

  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-white">

      {!isAdminRoute && <Navbar />}

      {isAdminRoute ? <AdminRoutes /> : <AnimatedRoutes />}

      {!isAdminRoute && <Footer />}

    </div>
  );
}


function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;