import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import DashBoard from "./Pages/DashBoard";
import Orders from "./Pages/Orders";
import Products from "./Pages/Products";
import Reports from "./Pages/Reports";
import AddProduct from "./Components/AddProduct";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./Components/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <div >
        <Routes>
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/orders" element={<Orders />} />

        
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
      <Footer />
    </Router>
  );
}

export default App;
