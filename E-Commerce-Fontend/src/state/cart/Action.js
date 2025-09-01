// From Screenshot 2025-04-03 153332.png

import { api } from "../../config/apiConfig";
import { ADD_ITEM_TO_CART_FAILURE, ADD_ITEM_TO_CART_REQUEST, ADD_ITEM_TO_CART_SUCCESS, GET_CART_FAILURE, GET_CART_REQUEST, GET_CART_SUCCESS, REMOVE_CART_ITEM_FAILURE, REMOVE_CART_ITEM_REQUEST, REMOVE_CART_ITEM_SUCCESS, UPDATE_CART_ITEM_FAILURE, UPDATE_CART_ITEM_REQUEST, UPDATE_CART_ITEM_SUCCESS } from "./ActionType"

export const get = () => async (dispatch) => {
    dispatch({ type: GET_CART_REQUEST });

    try {
        const { data } = await api.get(`/api/cart/`);
        dispatch({ type: GET_CART_SUCCESS, payload: data });
        console.log("cart : ",data);
    } catch (error) {
        dispatch({ type: GET_CART_FAILURE, payload: error.message });
    }
};


export const addItemToCart=(reqData) => async (dispatch) => {
    dispatch({type:ADD_ITEM_TO_CART_REQUEST})

    try {
    const {data}=await api.put("/api/cart/add",reqData)
    dispatch({type:ADD_ITEM_TO_CART_SUCCESS,payload:data})
    } catch (error) {
    dispatch({type:ADD_ITEM_TO_CART_FAILURE,payload:error.message})
    }
}

// From Screenshot 2025-04-03 153352.png
export const removeCartItem=(cartItemId)=>async (dispatch)=>{  
    dispatch({type:REMOVE_CART_ITEM_REQUEST})  

try {  
    const {data}=await api.delete(`/api/cart-items/${cartItemId}`)  
    dispatch({type:REMOVE_CART_ITEM_SUCCESS,payload:cartItemId})  
} catch (error) {  
    dispatch({type:REMOVE_CART_ITEM_FAILURE,payload:error.message})  
} }  

// From Screenshot 2025-04-03 153504.png
export const updateCartItem=(reqData)=>async (dispatch)=>{
    dispatch({type:UPDATE_CART_ITEM_REQUEST})

    try {
    const {data}=await api.put(`/api/cart-items/${reqData.cartItemId}`,reqData.data)
    dispatch({type:UPDATE_CART_ITEM_SUCCESS,payload:data})
    } catch (error) {
    dispatch({type:UPDATE_CART_ITEM_FAILURE,payload:error.message})
    }
}


