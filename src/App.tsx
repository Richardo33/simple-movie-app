import { BrowserRouter, Routes, Route } from "react-router-dom";
import Movie from "./pages/movie";
import Login from "./pages/login";
import Navbar from "./components/navbar";
import { AuthProvider } from "./context/authProvider";
import PrivateRoute from "./routes/privateRoute";
import Dashboard from "./pages/dashboard";
import Favourites from "./pages/favourites";

function App() {
  return (
    <div className="background">
      <AuthProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route path="/movies" element={<Movie />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/favourites"
              element={
                <PrivateRoute>
                  <Favourites />
                </PrivateRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
