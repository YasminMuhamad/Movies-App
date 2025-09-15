import ar from "../../Local/ar";
import en from "../../Local/en";

const INITIAL_VALUE = {
    lang: "EN",
    content: en
}

export default function langReducer(state = INITIAL_VALUE, action) {
    switch (action.type) {
        case "TOGGLE_LANG":
            if (state.lang === "EN") {
                return { ...state, lang: "AR", content: ar };
            } else {
                return { ...state, lang: "EN", content: en };
            }

        default:
            return state;
    }
}