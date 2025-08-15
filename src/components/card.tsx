interface CardProps{
  id: number;
  vote_average: number;
  img_url: string;
  title: string;
}

export default function Card({id,vote_average,img_url,title}: CardProps) {
  return (
    <div className="border p-3 rounded-2xl shadow mb-4">
      <img src={img_url} alt={title} className="w-full  object-cover mb-2"/>
      <h2 className="font-semibold">{title}</h2>
      <p>Rating: {vote_average}</p>
    </div>
  );
}
