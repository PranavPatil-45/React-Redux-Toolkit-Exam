import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../Redux-Toolkit/Slices/ProductSlice";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  // --- Prepare data for charts --- //
  const categoryCount = {};

  products.forEach((p) => {
    categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
  });

  const categories = Object.keys(categoryCount);

  const barData = {
    labels: categories,
    datasets: [
      {
        label: "Number of Products",
        data: categories.map((c) => categoryCount[c]),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const pieData = {
    labels: categories,
    datasets: [
      {
        label: "Number of Products by Category",
        data: categories.map((c) => categoryCount[c]),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
        ],
      },
    ],
  };

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>

      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <h5>Products per Category (Bar Chart)</h5>
          <Bar data={barData} />
        </div>

        <div className="col-md-6 mb-4">
          <h5>Products per Category (Pie Chart)</h5>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
