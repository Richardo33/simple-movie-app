import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card } from "../components/ui/card";
import { api } from "@/services/api";

type Movie = {
  id: number;
  Title: string;
  Year: number;
  genre?: string;
  Poster: string;
  Runtime: string;
  Plot?: string;
};

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await api.get<Movie[]>("/movies"); // ambil semua dulu
        const found = res.data.find((m) => m.id === Number(id));
        setMovie(found || null);
      } catch (error) {
        console.error("Gagal fetch movie detail", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading detail...</p>;
  }

  if (!movie) {
    return <p className="text-center mt-10">Movie not found</p>;
  }

  return (
    <div className="flex justify-center mt-8">
      <Card className="w-full max-w-lg p-6 rounded-lg shadow-lg bg-white flex flex-col items-center">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-60 h-80 object-cover mb-4 rounded"
        />
        <h2 className="text-2xl font-bold mb-2 text-center">{movie.Title}</h2>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Year:</span> {movie.Year}
        </p>
        {movie.genre && (
          <p className="text-gray-600 mb-2">
            <span className="font-semibold">Genre:</span> {movie.genre}
          </p>
        )}
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Runtime:</span> {movie.Runtime}
        </p>
        {movie.Plot && (
          <p className="text-gray-700 text-center mt-4">{movie.Plot}</p>
        )}
      </Card>
    </div>
  );
}
