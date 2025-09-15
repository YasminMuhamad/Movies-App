const INITIAL_STATE = {
    movies_list: []
}

export default function reduceGetMovies(state = INITIAL_STATE, action){
    switch(action.type){
        case "GET_MOVIES":
        return{
            ...state,
            movies_list: action.payload
        }
        default:
            return state
    }
}