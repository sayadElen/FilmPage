export interface Actor {
  id: number;
  name: string;
  profile_path: string | null;
  character: string;
}

export interface ActorListProps {
  credits: Actor[];
}


export default function ActorCard({credits}: ActorListProps) {
  return (
    <div className="z-10 bg-[rgba(55,58,62,0.48)] rounded-xl mt-8 max-w-5xl w-full mx-4 p-4">
      <h2 className="text-2xl font-bold text-white mb-4">Credits</h2>
      <div className="flex overflow-x-auto gap-6 pb-2">
        {credits.map((actor)=>(
          <div
            key={actor.id}
            className="flex flex-col items-center min-w-[120px] max-w-[120px]"
          >
            <div className="w-[100px] h-[140px] bg-gray-700 rounded-lg overflow-hidden mb-2 flex items-center justify-center">
              {actor.profile_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                  alt={actor.name}
                  className="object-cover w-full h-full"
                />
              ) : (
                <span className="text-gray-400 text-xs">No Image</span>
              )}
            </div>
            <span className="text-white text-sm text-center">{actor.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
