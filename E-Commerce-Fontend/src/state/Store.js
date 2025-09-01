import { legacy_createStore as createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk';  // Correct import statement
import { authReducer } from './Auth/Reducer';
import { customerProductReducer } from './product/Reducer';
import { cartReducer } from './cart/Reducer';

const rootReducer = combineReducers({
   auth:authReducer,
   products:customerProductReducer,
   cart:cartReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;