
import api from "./api";

export const searchMovies = async (query) => {
  const response = await api.get(`/search?query=${query}`);
  return response.data;
};

export const getMovieDetails = async (id, type = "movie") => {
  const response = await api.get(`/movie/${id}?type=${type}`);
  return response.data;
};

export const getTopRatedMovies = async () => {
  const response = await api.get("/top-rated");
  return response.data;
};

export const getTrendingMovies = async () => {
  const response = await api.get("/trending");
  return response.data;
};

export const getComingSoonMovies = async () => {
  const response = await api.get("/coming-soon");
  return response.data;
};
