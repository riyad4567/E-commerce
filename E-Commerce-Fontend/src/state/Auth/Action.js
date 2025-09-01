import axios from 'axios';
import { API_BASE_URL } from '../../config/apiConfig';
import { GET_USER_FAILURE, GET_USER_REQUEST, GET_USER_SUCCESS, LOGIN_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS, LOGOUT, REGISTER_FAILURE, REGISTER_REQUEST, REGISTER_SUCCESS } from './ActionType';

const token=localStorage.getItem("jwt");

// Action Creators
const registerRequest = () => ({ type: REGISTER_REQUEST });
const registerSuccess = (user) => ({ type: REGISTER_SUCCESS, payload: user });
const registerFailure = (error) => ({ type: REGISTER_FAILURE, payload: error });

// Async Action for Registration
export const register = (userData) => async (dispatch) => {
  dispatch(registerRequest());
  
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/signup`, userData);
    const user = response.data;
    
    if (user.jwt) {
      localStorage.setItem("jwt", user.jwt);
    }
    
    dispatch(registerSuccess(user.jwt));
    
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    dispatch(registerFailure(errorMessage));
    throw errorMessage; // Re-throw for component-level handling
  }
};

// Login Actions (for completeness)
const loginRequest = () => ({ type: LOGIN_REQUEST });
const loginSuccess = (user) => ({ type: LOGIN_SUCCESS, payload: user });
const loginFailure = (error) => ({ type: LOGIN_FAILURE, payload: error });


export const login = (userData) => async (dispatch) => {
  dispatch(loginRequest());
  
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/signin`, userData);
    const user = response.data;
    
    if (user.jwt) {
      localStorage.setItem("jwt", user.jwt);
    }
    
    dispatch(loginSuccess(user));
    
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    dispatch(loginFailure(errorMessage));
    throw errorMessage;
  }
};


//getUser
const getUserRequest = () => ({ type: GET_USER_REQUEST });
const getUserSuccess = (user) => ({ type: GET_USER_SUCCESS, payload: user });
const getUserFailure = (error) => ({ type: GET_USER_FAILURE, payload: error });

export const getUser = (jwt) => async (dispatch) => {
  dispatch(getUserRequest());
  
  try {
    const response = await axios.get(`${API_BASE_URL}/api/profile`, {
        "Authorization":`Bearer ${jwt}`
    });
    const user = response.data;
    
   
    dispatch(getUserSuccess(user));
    
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    dispatch(getUserFailure(errorMessage));
    throw errorMessage;
  }
};




// Logout Action
export const logout = () => (dispatch) => {
  dispatch({type:LOGOUT,payload:null})
  localStorage.clear();
};

