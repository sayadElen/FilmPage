"use client";
import ActorCard from "@/components/actorCard";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import VideoCard from "@/components/videoCard";
import { ActorListProps } from "@/components/actorCard";
import { Actor } from "@/components/actorCard";
import { Video } from "@/components/videoCard";
interface IMovieDetails{
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
}



export default function FilmPage(){
  const {id}=useParams();
 const [movie, setMovie] = useState<IMovieDetails | null>(null);
const [credits, setCredits] = useState<ActorListProps[]>([]);

const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    if(!id) return;
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_API_KEY}`
    )
      .then((res)=>res.json())
      .then((data)=>setMovie(data));
       
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${process.env.NEXT_PUBLIC_API_KEY}`
    )
      .then((res)=>res.json())
      .then((data)=>setCredits(data.cast));
    
    fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${process.env.NEXT_PUBLIC_API_KEY}`
  )
    .then((res)=>res.json())
    .then((data)=>setVideos(data.results || []));
  }, [id]);

  if (!movie) return <div>Loading...</div>;

  return (
    <div
      className="min-h-screen flex items-center justify-center py-[150px] gap-[80px] flex-col relative w-full p-10"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
<div className="z-10 flex flex-col md:flex-row items-center md:items-start gap-12 rounded-xl max-w-4xl w-full mx-4">
        <div className="bg-[rgba(55,58,62,0.48)] rounded-xl p-2 shadow-lg flex-shrink-0 flex items-center h-[480px]">
          <img
             src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="rounded-xl h-full object-cover"
            style={{ width: "260px" }}
          />
        </div>
        <div className="bg-[rgba(55,58,62,0.62)] rounded-xl p-6 w-full flex items-center h-[480px]">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2 text-white">
              {movie.title}
              <span className="text-pink-400 font-normal ml-2">
                {movie.release_date }
              </span>
            </h1>
            <p className="mb-4 text-white">{movie.overview}</p>
          </div>
        </div>
      </div>


<ActorCard credits={credits} />
<VideoCard videos={videos} />

    </div>
    
 
  );
}


   
 