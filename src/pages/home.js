import { useEffect, useState, useContext } from "react";
import { useSelector } from "react-redux";
import { MovieCard } from "../component/movie_card";
import { axiosInstance } from "../network/axiosInstance";
import { LanguageContext } from "../Context/langContext";
import Spinner from "../component/Loader";
import en from "../Local/en";
import ar from "../Local/ar";

export function Home() {
  const { lang } = useContext(LanguageContext);
  const content = lang === "EN" ? en : ar;

  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // هنا جبنا قيمة اللودر من الريديوسر
  const { isLoading } = useSelector((state) => state.combineLoader);

  // الباجينيشن (popular movies)
  useEffect(() => {
    if (query.trim() === "") {
      axiosInstance
        .get("/movie/popular", {
          params: { page, language: lang === "EN" ? "en" : "ar" },
        })
        .then((res) => {
          setList(res.data.results);
          setTotalPages(res.data.total_pages);
        })
        .catch((err) => console.log(err));
    }
  }, [page, query, lang]); // ضفت lang

  // البحث
  useEffect(() => {
    if (query.trim() !== "") {
      axiosInstance
        .get("/search/movie", {
          params: { query, page, language: lang === "EN" ? "en" : "ar" },
        })
        .then((res) => {
          setSearchResults(res.data.results);
          setTotalPages(res.data.total_pages);
        })
        .catch((err) => console.log(err));
    } else {
      setSearchResults([]);
    }
  }, [query, page, lang]); // هنا كمان ضفت lang

  // نحدد اللي هيتعرض (بحث أو Popular)
  const moviesToShow = query.trim() !== "" ? searchResults : list;

  return (
    <div>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <h1 className="text-center my-3 h1">{content.home}</h1>

          {/* الباجينيشن */}
          <nav aria-label="Page navigation example">
            <ul className="pagination justify-content-center">
              {/* Previous */}
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  &laquo;
                </button>
              </li>

              {Array.from({ length: 3 }, (_, i) => {
                const pageNumber = page - 1 + i;
                if (pageNumber > 0 && pageNumber <= totalPages) {
                  return (
                    <li
                      key={pageNumber}
                      className={`page-item ${
                        page === pageNumber ? "active" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setPage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    </li>
                  );
                }
                return null;
              })}

              {/* Next */}
              <li
                className={`page-item ${
                  page === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages}
                >
                  &raquo;
                </button>
              </li>
            </ul>
          </nav>

          {/* البحث */}
          <form className="d-flex m-5" role="search">
            <input
              value={query}
              onChange={(e) => {
                setPage(1); // أول صفحة عند البحث
                setQuery(e.target.value);
              }}
              className="form-control me-2"
              type="search"
              placeholder={content.search}
              aria-label="Search"
            />
          </form>

          {/* عرض الأفلام */}
          <div className="d-flex flex-wrap gap-3 justify-content-center mb-5">
            {moviesToShow.length > 0 ? (
              moviesToShow.map((movie) => (
                <MovieCard
                  id={movie.id}
                  name={movie.title}
                  poster={movie.poster_path}
                  key={movie.id}
                  path={`/show/${movie.id}/`}
                />
              ))
            ) : (
              <p className="text-center mt-4">No results found.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
