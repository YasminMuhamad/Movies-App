import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { MovieCard } from "../component/movie_card";
import { axiosInstance } from "../network/axiosInstance";
import { LanguageContext } from "../Context/langContext";

function ShowMovie() {
  const params = useParams();
  const [movie, setMovie] = useState({});
  const { lang } = useContext(LanguageContext);

  useEffect(() => {
    axiosInstance
      .get(`/movie/${params.id}`, {
        params: { language: lang === "EN" ? "en-US" : "ar" },
      })
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [params.id, lang]); // ضفت lang عشان لما المستخدم يغير اللغة تعمل re-fetch

  return (
    <div className="container d-flex flex-wrap gap-3 justify-content-center">
      <MovieCard
        id={movie.id}
        name={movie.title}
        poster={movie.poster_path}
        overview={movie.overview}
        rate={movie.vote_average}
        original_language={movie.original_language}
      />
    </div>
  );
}

export default ShowMovie;
