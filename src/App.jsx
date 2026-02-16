import logo from './logo.svg';
import './App.css';
import { RouterProvider, createBrowserRouter, createHashRouter } from 'react-router-dom';
import Home from './Components/Home/Home'
import Cart from './Components/Cart/Cart';
import Products from './Components/Products/Products'
import Brands from './Components/Brands/Brands'
import Login from './Components/Login/Login'
import Register from './Components/Register/Register'
import Categories from './Components/Categories/Categories'
import Layout from './Components/Layout/Layout'
import NotFound from './Components/NotFound/NotFound'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import ProductDetailes from './Components/ProductDetailes/ProductDetailes';
import ShippingAddress from './Components/ShippingAddress/ShippingAddress';
import WhishList from './Components/WhishList/WhishList';
import AllOrders from './Components/AllOrders/AllOrders';
import CounterContextProvider from './Context/counterContext';
import UserContextProvider, { UserContext } from './Context/UserContext';
import { useContext, useEffect } from 'react';
import {Toaster} from 'react-hot-toast'



function App() {

  let routes = createHashRouter([
    {
      path: '/', element: <Layout />, children: [
        { index: true, element: <ProtectedRoute><Home /></ProtectedRoute> },
        { path: 'Cart', element: <ProtectedRoute><Cart /></ProtectedRoute> },
        { path: 'Products', element: <ProtectedRoute><Products /></ProtectedRoute> },
        { path: 'productdetailes/:id', element: <ProtectedRoute><ProductDetailes /></ProtectedRoute> },
        { path: 'Categories', element: <ProtectedRoute><Categories /></ProtectedRoute> },
        { path: 'allorders', element: <ProtectedRoute><AllOrders /></ProtectedRoute> },
        { path: 'shippingaddress/:cartId', element: <ProtectedRoute><ShippingAddress /></ProtectedRoute> },
        { path: 'Brands', element: <ProtectedRoute><Brands /></ProtectedRoute> },
        { path: 'login', element: <Login /> },
        { path: 'Register', element: <Register /> },
        { path: 'WhishList', element: <WhishList /> },
        { path: '*', element: <NotFound /> },
      ]
    }
  ])
  let { setUserToken } = useContext(UserContext);
  useEffect(() => {
    if (localStorage.getItem('userToken')) {
      setUserToken(localStorage.getItem('userToken'))
    }
  })
  return (
    <CounterContextProvider >
      <RouterProvider router={routes}></RouterProvider>
      <Toaster/>
    </CounterContextProvider>


  );
}

export default App;
