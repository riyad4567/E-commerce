
import { REGISTER_REQUEST,LOGIN_REQUEST,GET_USER_REQUEST,GET_USER_FAILURE,GET_USER_SUCCESS,REGISTER_SUCCESS,REGISTER_FAILURE,LOGIN_SUCCESS ,LOGIN_FAILURE} from "./ActionType";
const initialState = {
    user: null,
    isLoading: false,
    error: null,
    jwt: null,
    isAuthenticated: false
  };
  
  export const authReducer = (state = initialState, action) => {
    switch (action.type) {
      case REGISTER_REQUEST:
      case LOGIN_REQUEST:
      case GET_USER_REQUEST:
        return {
          ...state,
          isLoading: true,
          error: null
        };
  
      case REGISTER_SUCCESS:
      case LOGIN_SUCCESS:
        return {
          ...state,
          isLoading: false,
          error: null,
          jwt: action.payload.jwt,
          user: action.payload.user,
          isAuthenticated: true
        };
  
      case GET_USER_SUCCESS:
        return {
          ...state,
          isLoading: false,
          error: null,
          user: action.payload,
          isAuthenticated: true
        };
  
      case REGISTER_FAILURE:
      case LOGIN_FAILURE:
      case GET_USER_FAILURE:
        return {
          ...state,
          isLoading: false,
          error: action.payload,
          isAuthenticated: false
        };
  
      case 'LOGOUT':
        return {
          ...initialState
        };
  
      default:
        return state;
    }
  };