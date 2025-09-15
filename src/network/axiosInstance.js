import axios from "axios";
import myStore from "../Redux/Store";
import { changeLoader } from "../Redux/Actions/LoaderAction";

export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

axiosInstance.interceptors.request.use(
  function (config) {
    myStore.dispatch(changeLoader(true));

    config.params = {
      ...config.params,
      api_key: "29cf44b93ca83bf48d9356395476f7ad",
    };

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  function (response) {
    myStore.dispatch(changeLoader(false));
    return response;
  },
  function (error) {
    return Promise.reject(error);
  }
);
