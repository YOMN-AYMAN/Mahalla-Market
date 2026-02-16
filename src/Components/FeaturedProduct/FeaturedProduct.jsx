import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ThreeDots } from 'react-loader-spinner';
import { useQuery } from 'react-query';
import { CartContext } from '../../Context/CartContext';
import toast from 'react-hot-toast';
import { WhishListContex } from '../../Context/WhishListContext';

export default function FeaturedProduct() {
  function getProducts() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`);
  }

  const { data, isLoading } = useQuery('featuredProducts', getProducts);

  const { addToCart } = useContext(CartContext);
  const { addToWhishList, removeFromWhishList, getLoggedUserWishList } = useContext(WhishListContex);

  const [wishlistIds, setWishlistIds] = useState([]);

  // Fetch current wishlist on component mount
  useEffect(() => {
    async function fetchWishlist() {
      try {
        const { data } = await getLoggedUserWishList();
        if (data?.data) {
          setWishlistIds(data.data.map(product => product.id));
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      }
    }

    fetchWishlist();
  }, []);

  // Toggle wishlist state
  async function toggleWishlist(productId) {
    if (wishlistIds.includes(productId)) {
      try {
        const { data } = await removeFromWhishList(productId);
        if (data?.status === 'success') {
          toast.success(data.message);
          setWishlistIds(prev => prev.filter(id => id !== productId));
        }
      } catch (error) {
        toast.error("Failed to remove from wishlist");
      }
    } else {
      try {
        const { data } = await addToWhishList(productId);
        if (data?.status === 'success') {
          toast.success(data.message);
          setWishlistIds(prev => [...prev, productId]);
        }
      } catch (error) {
        toast.error("Failed to add to wishlist");
      }
    }
  }

  async function postToCart(id) {
    try {
      const { data } = await addToCart(id);
      if (data.status === 'success') {
        toast.success(data.message, {
          duration: 6000,
        });
      }
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  }

  return (
    <>
      <div className="title text-center fw-bold py-5 text-main">
        <h1 className="fw-bold">Featured Products</h1>
      </div>

      {isLoading ? (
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
        <div className="row gy-4">
          {data?.data.data.map((product) => (
            <div key={product.id} className="col-md-3 products">
              <div className="product p-2">
                <div className="icon">
                  <button
                    className="btn"
                    onClick={() => toggleWishlist(product.id)}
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
                  <span>{product.category.name}</span>
                  <h3 className="h5">
                    {product.title.split(" ").slice(0, 2).join(" ")}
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
                  Add TO Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
