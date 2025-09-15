import { useSelector } from "react-redux"
import { MovieCard } from "../component/movie_card"

export function Favorites() {
  const myFavs = useSelector((state) => state.combineFavs.favs)

  return (
    <div className="container d-flex flex-wrap gap-3 justify-content-center">
      {myFavs.length > 0 ? (
        myFavs.map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            name={movie.name}
            poster={movie.poster}
            // overview={movie.overview}
            // rate={movie.vote_average}
          />
        ))
      ) : (
        <h1>You have no favorites.</h1>
      )}
    </div>
  )
}
