import { Routes, Route } from "react-router-dom";
import Signin from "../pages/auth/Signin";
import MoviesList from "../pages/movies/MoviesList";      
import CreateMovies from "../pages/movies/CreateMovies";
import ProtectedRoute from "../components/layout/ProtectedRoute";
import MoviesEdit from "../pages/movies/MoviesEdit";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Signin />} />
      <Route path="/login" element={<Signin />} />

      <Route
        path="/movies"
        element={
          <ProtectedRoute>
            <MoviesList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/movies/create"
        element={
          <ProtectedRoute>
            <CreateMovies />
          </ProtectedRoute>
        }
      />

      <Route
        path="/movies/edit/:id"
        element={ 
          <ProtectedRoute>
            <MoviesEdit />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
