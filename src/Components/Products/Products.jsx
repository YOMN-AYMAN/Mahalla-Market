import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ThreeDots } from "react-loader-spinner";
import toast from "react-hot-toast";
import { CartContext } from "../../Context/CartContext";
import { WhishListContex } from "../../Context/WhishListContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [brandFilter, setBrandFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const { addToCart } = useContext(CartContext);
  const { addToWhishList, removeFromWhishList, getLoggedUserWishList } =
    useContext(WhishListContex);

  useEffect(() => {
    getAllProducts();
    fetchWishlist();
  }, []);

  async function getAllProducts() {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      setProducts(data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  }

  async function fetchWishlist() {
    try {
      const { data } = await getLoggedUserWishList();
      setWishlistIds(data.data.map((item) => item.id));
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  }

  async function toggleWishlist(productId) {
    if (wishlistIds.includes(productId)) {
      try {
        const { data } = await removeFromWhishList(productId);
        if (data.status === "success") {
          toast.success(data.message);
          setWishlistIds((prev) => prev.filter((id) => id !== productId));
        }
      } catch (error) {
        toast.error("Failed to remove from wishlist");
      }
    } else {
      try {
        const { data } = await addToWhishList(productId);
        if (data.status === "success") {
          toast.success(data.message);
          setWishlistIds((prev) => [...prev, productId]);
        }
      } catch (error) {
        toast.error("Failed to add to wishlist");
      }
    }
  }

  async function postToCart(id) {
    try {
      const { data } = await addToCart(id);
      if (data.status === "success") {
        toast.success(data.message, { duration: 6000 });
      }
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  }

  const brands = Array.from(
    new Set(products.map((p) => p.brand?.name).filter(Boolean))
  );

  const filteredProducts = products
    .filter(
      (product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (brandFilter === "" || product.brand?.name === brandFilter) &&
        (minPrice === "" || product.price >= Number(minPrice)) &&
        (maxPrice === "" || product.price <= Number(maxPrice))
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const resetFilters = () => {
    setSearchTerm("");
    setSortOrder("asc");
    setBrandFilter("");
    setMinPrice("");
    setMaxPrice("");
    setCurrentPage(1);
  };

  return (
    <>
      <div className="title text-center fw-bold py-5 text-main">
        <h1 className="fw-bold">Products</h1>
      </div>

      <div className="container my-3">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="form-select mb-2"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">Sort by Price: Low to High</option>
          <option value="desc">Sort by Price: High to Low</option>
        </select>
        <select
          className="form-select mb-2"
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
        >
          <option value="">All Brands</option>
          {brands.map((brand, index) => (
            <option key={index} value={brand}>
              {brand}
            </option>
          ))}
        </select>
        <div className="row mb-2">
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>
        <button className="btn w-100 mb-3 reset-btn" onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      {loading ? (
        <div className="row">
          <ThreeDots
            visible={true}
            height="100"
            width="100"
            color="#7B3F00"
            radius="9"
            ariaLabel="three-dots-loading"
            wrapperClass="d-flex justify-content-center mt-5"
          />
        </div>
      ) : (
        <>
          <div className="row gy-4">
            {paginatedProducts.map((product) => (
              <div key={product.id} className="col-md-3 products">
                <div className="product p-2">
                  <div className="icon">
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="btn"
                    >
                      <i
                        className={`fa-solid fa-heart fs-3 ${
                          wishlistIds.includes(product.id) ? "text-danger" : ""
                        }`}
                      ></i>
                    </button>
                  </div>

                  <Link
                    className="nav-link"
                    to={`/productdetailes/${product.id}`}
                  >
                    <img
                      src={product.imageCover}
                      className="w-100"
                      alt={product.title}
                    />
                    <span>{product.category?.name}</span>
                    <h3 className="h5">
                      {product.title.split(" ").splice(0, 2).join(" ")}
                    </h3>
                    <div className="d-flex py-3 justify-content-between align-items-center">
                      <span>{product.price} EGP</span>
                      <span className="font-sm">
                        <i className="fas fa-star rating-color me-1"></i>
                        {product.ratingsAverage}
                      </span>
                    </div>
                  </Link>

                  <button
                    onClick={() => postToCart(product.id)}
                    className="btn bg-main text-light w-100"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-4 mb-5">
        <button
          className="btn reset-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="btn reset-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}
