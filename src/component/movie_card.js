import { Link } from "react-router-dom";
import { Icon } from './icon'
import { useDispatch, useSelector } from "react-redux";
import { addToFavs, removeFromFavs } from "../Redux/Actions/ActionAdd2Fav"
import { useContext, useState } from "react";
import en from "../Local/en";
import ar from "../Local/ar";
import { LanguageContext } from "../Context/langContext";

export function MovieCard(props) {
    const { lang } = useContext(LanguageContext);
    const content = lang === "EN" ? en : ar;
    const myFavs = useSelector((state) => state.combineFavs.favs)

    const dispatch = useDispatch()

    const isFav = myFavs.some(f => f.id === props.id)

    const toggleFav = () => {
        if (isFav) {
            dispatch(removeFromFavs(props.id))
        } else {
            dispatch(addToFavs({
                id: props.id,
                name: props.name,
                poster: props.poster
            }))
        }
    }

    const [error, setError] = useState(false)

    const defaultImage = "https://bcassetcdn.com/public/blog/wp-content/uploads/2022/09/01203355/blue-building-circle-by-simplepixelsl-brandcrowd.png"

    return (
        <>
            <div className="card" style={{ width: "18rem" }}>
                {/* <img
                    src={`https://image.tmdb.org/t/p/w500/${props.poster}`}
                    className="card-img-top"
                    alt="can't show movie poster"
                /> */}
                <img
                    src={
                        error || !props.poster
                            ? defaultImage
                            : `https://image.tmdb.org/t/p/w500/${props.poster}`
                    }

                    onError={() => setError(true)}
                    className="card-img-top"
                    alt="can't show movie poster" />
                <div className="card-body">
                    <h5 className="card-title">{props.name}</h5>
                    {
                        props.path && <Link to={props.path} className="btn btn-primary">{content.show}</Link>
                    }
                    {
                        props.rate && <p className="badge bg-warning text-light me-2 mb-2">{content.rate} {props.rate}</p>
                    }
                    {
                        props.overview && <p> {content.overview}: {props.overview}</p>
                    }
                    {props.original_language && (
                        <p>
                            {content.original_language}: {content[props.original_language] || props.original_language}
                        </p>
                    )}

                    {/* <button className="btn" onClick={addToFavs}>{myFavs === true ?<Icon name="heart" fill="fill" color="red"/> : <Icon name="heart" fill="line"/>}</button> */}
                    <button className="btn" onClick={toggleFav}>
                        {isFav ? <Icon name="heart" fill="fill" color="red" /> : <Icon name="heart" fill="line" />}
                    </button>

                </div>
            </div>
        </>
    )
}