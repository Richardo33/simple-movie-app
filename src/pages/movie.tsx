import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useEffect, useState } from "react";
import { api } from "@/services/api";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Movie = {
  id: number;
  Title: string;
  Year: number;
  genre: string;
  Poster: string;
  Runtime: string;
};

export default function Movies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await api.get<Movie[]>("/movies");
        setMovies(res.data);
      } catch (error) {
        console.error("gagal fetch movies", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading movies...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center p-6 w-full">
        All Movies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
        {movies.map((movie) => (
          <Dialog key={movie.id}>
            <Card className="w-full h-[450px] p-4 rounded-lg bg-white flex flex-col items-center justify-between shadow-md">
              <div className="flex flex-col items-center">
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-40 h-56 object-cover mb-4 mx-auto rounded"
                />
                <h2 className="text-lg font-semibold text-center line-clamp-2">
                  {movie.Title}
                </h2>
                <p className="text-sm text-gray-500">{movie.Year}</p>
              </div>

              <div className="w-full">
                <p className="text-sm text-gray-600 italic text-center">
                  {movie.Runtime}
                </p>
                <DialogTrigger asChild>
                  <Button
                    className=" w-full mt-4"
                    variant="gradient"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    View Detail
                  </Button>
                </DialogTrigger>
              </div>
            </Card>

            <DialogContent>
              {selectedMovie && (
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold mb-2 text-center">
                    {selectedMovie.Title}
                  </DialogTitle>
                  <DialogDescription asChild>
                    <div className="flex flex-col items-center">
                      <img
                        src={selectedMovie.Poster}
                        alt={selectedMovie.Title}
                        className="w-48 h-72 object-cover mb-4 rounded"
                      />
                      <p className="text-gray-600">
                        <span className="font-semibold">Year:</span>{" "}
                        {selectedMovie.Year}
                      </p>
                      <p className="text-gray-600">
                        <span className="font-semibold">Genre:</span>{" "}
                        {selectedMovie.genre}
                      </p>
                      <p className="text-gray-600">
                        <span className="font-semibold">Runtime:</span>{" "}
                        {selectedMovie.Runtime}
                      </p>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              )}
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
