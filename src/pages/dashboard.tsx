import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { Film, Star, Clock } from "lucide-react";

type Movie = {
  id: number;
  Title: string;
  Year: string;
  Runtime: string;
  Poster: string;
};

export default function Dashboard() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await api.get<Movie[]>("/movies");
        setMovies(res.data);
      } catch (error) {
        console.error("Gagal fetch movies", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading Dashboard...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-10 text-center">
        🎬 Movie Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Film className="w-5 h-5 text-blue-500" /> Total Movies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{movies.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" /> Favourites
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">3</p>
            <p className="text-sm text-gray-500">Sample favourites</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-500" /> Avg Runtime
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">110 min</p>
            <p className="text-sm text-gray-500">Approx duration</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
