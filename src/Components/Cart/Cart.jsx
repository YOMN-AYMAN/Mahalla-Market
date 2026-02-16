import React, { useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styles from './Cart.module.css';
import { CartContext } from '../../Context/CartContext';
import { ThreeDots } from 'react-loader-spinner';
import { Link } from 'react-router-dom';



export default function Cart() {
  let { getCartItems, deleteCartItems, updateCartItems } = useContext(CartContext);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getItems() {
    let { data } = await getCartItems()
    console.log(data)
    setCart(data)
    setLoading(false)
  }

  async function deleteItem(id) {
    setLoading(true)
    let { data } = await deleteCartItems(id)
    console.log(data)
    setCart(data)
    setLoading(false)
  }

  async function updateCart(id, count) {
    if (count < 1) {
      let { data } = await deleteCartItems(id)
      setCart(data)
    } else {
      let { data } = await updateCartItems(id, count)
      setCart(data)
    }

  }

  useEffect(() => {
    getItems()
  }, [])

  return (
    <>
      <div className="bg-main-light p-2 mt-5">
        <h2 className="text-center fw-bold text-main">Cart</h2>
        {loading ? (
          <div className="loading">
            <ThreeDots
              height={100}
              width={100}
              radius={5}
              color="#7B3F00"
              ariaLabel="ball-triangle-loading"
              wrapperClass="d-flex justify-content-center mt-5"
              visible={true}
            />
          </div>
        ) : cart ? (
          <>
            <p className="text-main">numOfCartItems: {cart.numOfCartItems}</p>
            <p className="text-main">
              totalCartPrice: {cart.data.totalCartPrice} EGP
            </p>
            {cart.data.products.map((product, index) => (
              <div
                key={index}
                className="row align-items-center p-2 m-0 border-1 border-bottom"
              >
                <div className="col-md-1">
                  <div className="img">
                    <img
                      src={product.product.imageCover}
                      className="w-100"
                      alt={product.product.title}
                    />
                  </div>
                </div>
                <div className="col-md-10">
                  <div className="item">
                    <h3 className="h5 fw-bold">
                      {product.product.title.split(" ").slice(0, 3).join(" ")}
                    </h3>
                    <p className="text-main fw-bold">
                      price : {product.price} EGP
                    </p>
                    <button
                      onClick={() => deleteItem(product.product.id)}
                      className="btn"
                    >
                      <i className="fas fa-trash-can text-danger"></i> Remove
                    </button>
                  </div>
                </div>
                <div className="col-md-1">
                  <div className="count">
                    <button
                      onClick={() =>
                        updateCart(product.product.id, product.count + 1)
                      }
                      className="btn brdr p-1"
                    >
                      +
                    </button>
                    <span className="mx-2">{product.count}</span>
                    <button
                      onClick={() =>
                        updateCart(product.product.id, product.count - 1)
                      }
                      className="btn brdr p-1"
                    >
                      -
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <Link
              to={`/shippingaddress/${cart.data._id}`}
              className="btn bg-main text-light m-3"
            >
              online payment
            </Link>
          </>
        ) : (
          <h2>Cart is empty............</h2>
        )}
      </div>
    </>
  );
}
