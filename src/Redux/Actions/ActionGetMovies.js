import axios from "axios";

export const GetMovies = () => (dispatch) => {
  return axios
    .get("https://api.themoviedb.org/3/movie/popular?api_key=29cf44b93ca83bf48d9356395476f7ad")
    .then((res) =>
      dispatch({
        type: "GET_MOVIES",
        payload: res.data.results,
      })
    )
    .catch((err) => console.log(err));
};
