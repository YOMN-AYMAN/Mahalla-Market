// import axios from "axios";
// import { createContext } from "react";


// export let WhishListContex= createContext();

// export function WhishListContexProvider(props){
    

//     let headers={
//         token : localStorage.getItem('user token') /// Authorization Bearer
//     }
//    async function addToWhishList(productId) { 
//      return axios.post(`https://ecommerce.routemisr.com/api/v1/wishlist` ,{ // send to API
//         productId
//      },{
//          headers
//      })
//         .then((response)=>response)
//         .catch((err)=>err)
        
//     }
//    async function getWhishListItems(productId) { 
//      return axios.get(`https://ecommerce.routemisr.com/api/v1/wishlist` ,{
//          headers
//      })
//         .then((response)=>response)
//         .catch((err)=>err)
        
//     }
//     return<WhishListContex.Provider value={{addToWhishList , getWhishListItems}}>
//         {props.children}
//     </WhishListContex.Provider>
// }
// export default WhishListContexProvider;


import axios from "axios";
import { createContext } from "react";

export let WhishListContex = createContext();

export function WhishListContexProvider(props) {
  let headers = {
    token: localStorage.getItem('user token') // Replace with 'Authorization' if needed
  };

  // Add to wishlist
  async function addToWhishList(productId) {
    return axios.post(
      `https://ecommerce.routemisr.com/api/v1/wishlist`,
      { productId },
      { headers }
    )
      .then((response) => response)
      .catch((err) => err);
  }

  // Get wishlist
  async function getLoggedUserWishList() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
      headers
    })
      .then((response) => response)
      .catch((err) => err);
  }

  // Remove from wishlist
  async function removeFromWhishList(productId) {
    return axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      headers
    })
      .then((response) => response)
      .catch((err) => err);
  }

  return (
    <WhishListContex.Provider value={{ addToWhishList, getLoggedUserWishList, removeFromWhishList }}>
      {props.children}
    </WhishListContex.Provider>
  );
}

export default WhishListContexProvider;
