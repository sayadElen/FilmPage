import { useState } from "react";

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export default function VideoCard({ videos }: { videos: Video[] }) {
  const [openVideo, setOpenVideo] = useState<string | null>(null);

  return (
    <div className="z-10 bg-[rgba(55,58,62,0.48)]  rounded-xl mt-8 max-w-5xl w-full mx-4 p-4">
      <h2 className="text-2xl font-bold text-white mb-4">Videos</h2>
      <div className="flex overflow-x-auto gap-6 pb-2">
        {videos
          .filter((v) => v.site === "YouTube")
          .map((video) => (
            <div
              key={video.id}
              className="flex flex-col items-center min-w-[120px] max-w-[120px] cursor-pointer"
              onClick={() => setOpenVideo(video.key)}
            >
              <div className="w-[100px] h-[140px] bg-gray-700 rounded-lg overflow-hidden mb-2 flex items-center justify-center relative">
                <img
                  src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                  alt={video.name}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white opacity-90"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <span className="text-white text-sm text-center">{video.name}</span>
            </div>
          ))}
      </div>
      {openVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(55,58,62,0.48)] ">
          <div className="relative w-full max-w-2xl">
            <button
              className="absolute -top-6 -right-6 text-white text-3xl"
              onClick={() => setOpenVideo(null)}
            >
              &times;
            </button>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src={`https://www.youtube.com/embed/${openVideo}`}
                title="YouTube video player"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-[360px] rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}