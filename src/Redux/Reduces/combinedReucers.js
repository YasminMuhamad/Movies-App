import { combineReducers } from "redux";
import reduceChangeTheme from "./reduceChangTheme";
import reduceAddToFavs from "./reduceAdd2Favs";
import reduceGetMovies from "./reduceGetMovies"
import loaderReducer from "./LoaderReducer";
import langReducer from "./LangRducer";

export default combineReducers ({
    combineTheme: reduceChangeTheme,
    combineFavs: reduceAddToFavs,
    combineGetMovies: reduceGetMovies,
    combineLoader: loaderReducer,
    combineLang: langReducer
})