export const addToFavs = (movie) => ({
  type: "ADD_TO_FAVS",
  payload: movie
})

export const removeFromFavs = (id) => ({
  type: "REMOVE_FROM_FAVS",
  payload: id
})
