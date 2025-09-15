import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Login } from './pages/login';
import { Signup } from './pages/signup';
import { BrowserRouter } from 'react-router-dom';
import { Route, Switch } from 'react-router-dom/cjs/react-router-dom.min';
import { Navbar } from './component/navbar';
import { Home } from './pages/home';
import { NotFound } from './pages/not_found';
import ShowMovie from './pages/show_movie';
import { Footer } from './component/foooter';
import { Favorites } from './pages/favorites';
import { LanguageProvider, LanguageContext } from './Context/langContext'; 
import { useSelector } from 'react-redux';
import { useContext } from 'react';

function AppContent() {
  const theme = useSelector((state) => state.combineTheme.theme);
  const { lang } = useContext(LanguageContext);

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${theme === "light" ? "bg-light text-dark" : "bg-dark text-light"}`}
      dir={lang === "EN" ? "ltr" : "rtl"}
    >
      <BrowserRouter>
        <Navbar />
        <main className="flex-grow-1">
          <Switch>
            <Route component={Home} path="/" exact />
            <Route component={Login} path="/login" exact />
            <Route component={Signup} path="/signup" exact />
            <Route component={Favorites} path="/favorites" exact />
            <Route component={ShowMovie} path="/show/:id" exact />
            <Route component={NotFound} path="*" />
          </Switch>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
