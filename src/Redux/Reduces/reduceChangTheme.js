const INITIAL_STATE = {
    theme: "light"
}

export default function reduceChangeTheme(state = INITIAL_STATE, action){
    switch(action.type){
        case "CHANGE_THEME":
        return{
            ...state,
            theme: action.payload
        }
        default:
            return state
    }
}