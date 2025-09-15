const INITIAL_STATE = {
  favs: []
}

export default function reduceAddToFavs(state = INITIAL_STATE, action) {
  switch (action.type) {
    case "ADD_TO_FAVS":
      return {
        ...state,
        favs: [...state.favs, action.payload]
      }

    case "REMOVE_FROM_FAVS":
      return {
        ...state,
        favs: state.favs.filter(f => f.id !== action.payload)
      }

    default:
      return state
  }
}
