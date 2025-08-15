"use client";
import { useState, useEffect } from "react";

import Search from "@/components/search/input";
import Card from "@/components/card";
import Link from "next/link";


interface IMovieProps{
  id: number;
  vote_average: number;
  poster_path: string;
  title: string;
}
export default function Home() {
  const [inpVal, setinpVal]=useState("");
  const [movies, setMovies]=useState([]); 
 useEffect(()=>{
  if(inpVal.trim()===""){
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_API_KEY}`
    )
      .then((res)=>res.json())
      .then((res)=>setMovies(res.results));
    return
  }

  const timer=setTimeout(()=>{
    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_API_KEY}&query=${inpVal}`
    )
      .then((res)=>res.json())
      .then((res)=>setMovies(res.results));
  }, 500);

  return()=>clearTimeout(timer);
}, [inpVal]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
    
    
        <Search changeInpValue={(e: string)=>setinpVal(e)} /> 
     

   
     

  
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((elm: IMovieProps)=>(
          <Link key={elm.id} href={`/films/${elm.id}`}>
            <Card
              vote_average={elm.vote_average}
              id={elm.id}
              img_url={`https://image.tmdb.org/t/p/w500${elm.poster_path}`}
              title={elm.title}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}