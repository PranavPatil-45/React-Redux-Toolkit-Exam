import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchProducts,
  deleteProduct,
  setSearch,
  setFilterCategory,
} from "../Redux-Toolkit/Slices/ProductSlice";

const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: products, loading, error, search, filterCategory } =
    useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Products</h2>
        <button
          className="btn btn-success"
          onClick={() => navigate("/add-product")}
        >
          Add Product
        </button>
      </div>

      {/* Search & Filter */}
      <div className="d-flex mb-3">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
        <select
          className="form-select"
          value={filterCategory}
          onChange={(e) => dispatch(setFilterCategory(e.target.value))}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothes">Clothes</option>
          <option value="Books">Books</option>
        </select>
      </div>

      {/* the products which are being filtered or searched will appear here */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="p-4 bg-white rounded-lg shadow-md flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold mb-1">{p.name}</h3>
                <p className="text-gray-500 mb-2">{p.category}</p>
                <p className="text-indigo-600 font-bold">${p.price}</p>
              </div>
              <button
                className="btn btn-danger mt-3 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                onClick={() => dispatch(deleteProduct(p.id))}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No products available</p>// error if the products are not available
      )}
    </div>
  );
};

export default Products;
