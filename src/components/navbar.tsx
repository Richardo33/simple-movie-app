import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import useAuth from "@/hooks/useAuth";

export default function Navbar() {
  const { token, logout } = useAuth();
  return (
    <nav className="flex justify-center gap-4 py-8 bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#ff9900]/20 text-white shadow-lg">
      {token && (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/">Dashboard</Link>
        </Button>
      )}
      <Button asChild variant="ghost" className="w-32">
        <Link to="/movies">Movies</Link>
      </Button>
      {token && (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/favourites">Favourites</Link>
        </Button>
      )}

      {token ? (
        <Button onClick={logout} variant="destructive" className="w-32">
          Logout
        </Button>
      ) : (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/login">Login</Link>
        </Button>
      )}
    </nav>
  );
}
