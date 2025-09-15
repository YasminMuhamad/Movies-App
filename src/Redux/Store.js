import { applyMiddleware, createStore } from "redux";
import combinedReucers from "./Reduces/combinedReucers";
import { composeWithDevTools } from "redux-devtools-extension";
import { thunk } from "redux-thunk";

const myStore = createStore(combinedReucers, composeWithDevTools(applyMiddleware(thunk)))

export default myStore