import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ChangeTheme } from "../Redux/Actions/ActionChangeTheme";
import { Icon } from "./icon";
import { useContext } from "react";
import { LanguageContext } from "../Context/langContext";
import en from "../Local/en";
import ar from "../Local/ar";

export function Navbar() {
    const myTheme = useSelector((state) => state.combineTheme.theme)
    const dispatch = useDispatch()
    const changeCurrentTheme = () => {
        dispatch(ChangeTheme(myTheme === "dark" ? "light" : "dark"))
    }

    const favsCount = useSelector((state) => state.combineFavs.favs.length)

    const { lang, setLang } = useContext(LanguageContext)
    const content = lang === "EN" ? en : ar;

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">{content.app_name}</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" to="/">{content.home}</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/login">{content.login}</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/signup">{content.signup}</Link>
                        </li>
                    </ul>
                </div>

                <Link className="nav-link position-relative" to="/favorites">
                    <button className="btn position-relative">
                        <Icon name="heart" fill="line" />
                        {favsCount > 0 && (
                            <span className="position-absolute badge rounded-pill bg-danger"
                                style={{ top: "0px", right: "0px", fontSize: "0.6rem" }}>
                                {favsCount}
                            </span>
                        )}
                    </button>
                </Link>

                <button onClick={changeCurrentTheme} className="btn btn-link">
                    {myTheme === "light" ? <Icon name="moon" fill="line" /> : <Icon name="sun" fill="line" />}
                </button>

                <button
                    className="btn btn-outline-primary mb-3"
                    onClick={() => setLang(lang === "EN" ? "AR" : "EN")}
                >
                    {lang === "EN" ? "AR" : "EN"}
                </button>
            </div>
        </nav>
    )
}
