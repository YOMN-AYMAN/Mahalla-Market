import React, { useContext, useEffect, useState } from "react";
import styles from "./WhishList.module.css";
import { WhishListContex } from "../../Context/WhishListContext";
import { ThreeDots } from "react-loader-spinner";
import axios from "axios";
import { Helmet } from "react-helmet";

export default function WhishList() {
  let { getWhishListItems } = useContext(WhishListContex);

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWishlist() {
      try {
        let headers = {
          token: localStorage.getItem("user token"),
        };
        const response = await axios.get(
          "https://ecommerce.routemisr.com/api/v1/wishlist",
          {
            headers,
          }
        );
        setWishlistItems(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
        setLoading(false);
      }
    }

    fetchWishlist();
  }, []);

  const handleDeleteItem = async (itemId) => {
    try {
      let headers = {
        token: localStorage.getItem("user token"),
      };
      await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${itemId}`,
        {
          headers,
        }
      );
      setWishlistItems(wishlistItems.filter((item) => item._id !== itemId));
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div>
      <div className="title text-center fw-bold py-5 text-main">
        <h1 className="fw-bold">Wish List</h1>
      </div>

      <div className="bg-main-light p-2 mt-5">
        {loading ? (
          <div className="loading">
            <ThreeDots
              visible={true}
              height="100"
              width="100"
              color="#7B3F00"
              radius="9"
              ariaLabel="three-dots-loading"
              wrapperStyle={{}}
              wrapperClass=" d-flex justify-content-center mt-5"
            />
          </div>
        ) : (
          <div>
            <Helmet>
              <meta charSet="utf-8" />
              <title>WhishList</title>
            </Helmet>

            {wishlistItems.length === 0 ? (
              <div className="text-center py-5">
                <h4 className="text-muted">No items in the WishList</h4>
              </div>
            ) : (
              <ul>
                {wishlistItems.map((item) => (
                  <div
                    key={item._id}
                    className="row p-2 m-0 border-1 bottom d-flex justify-content-center align-items-center"
                  >
                    <div className="col-md-2">
                      <div className="img">
                        <img
                          src={item.imageCover}
                          width={100}
                          alt={item.brand?.name}
                        />
                      </div>
                    </div>

                    <div className="col-md-10">
                      <div className="item">
                        <h3 className="h5 fw-bold">
                          {item.brand?.name
                            ?.split(" ")
                            .splice(0, 3)
                            .join(" ") || "Brand Name Unavailable"}
                        </h3>
                        <p className="text-main fw-bold">
                          Ratings Quantity : {item.ratingsQuantity}
                        </p>
                        <button
                          onClick={() => handleDeleteItem(item._id)}
                          className="btn"
                        >
                          <i className="fas fa-trash-can text-danger"></i>{" "}
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
