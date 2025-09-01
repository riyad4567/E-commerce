import React, { useEffect } from "react";
import CartItem from "./CartItem";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../../../slice/CartSlice";


const Cart = () => {
  const {cart}=useSelector(store=>store)
  // const { updateCartItem, deleteCartItem } = useSelector(state => state.cart);
  const dispatch=useDispatch();
  useEffect(()=>{
    dispatch(getCart())
  },[dispatch,cart.updateCartItem,cart.deleteCartItem])
  
  return (
    
    <div className="lg:grid grid-cols-3 lg:px-16 relative">
      {/* Cart Items Section */}
      <div className="col-span-2">
       {cart.cart?.cartItems.map( (item)=><CartItem item={item} />)}
      </div>

      {/* Price Summary Section */}
      <div className="px-5 sticky top-0 h-[100vh] mt-5 lg:mt-0">
        <div className="border p-5 rounded-md">
          <p className="uppercase font-bold opacity-60 pb-4">Price details</p>
          <hr />

          <div className="space-y-3 font-semibold">
            <div className="flex justify-between pt-3 text-black">
              <span>Price</span>
              <span>৳{cart.cart?.totalPrice}</span>
            </div>

            <div className="flex justify-between">
              <span>Discount</span>
              <span className="text-green-600">-৳{cart.cart?.discount}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Charges</span>
              <span>৳100</span>
            </div>

            <hr className="my-2" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total Amount</span>
              <span>৳{cart.cart?.totalDiscountedPrice}</span>
            </div>
          </div>

          <button className="w-full py-3 mt-5 bg-purple-600 text-white rounded-md hover:bg-purple-700">
            CHECKOUT
          </button>

          <p className="text-green-600 text-sm mt-3">
            You will save ৳500 on this order
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;


