"use client";

export default function Search({changeInpValue }: { changeInpValue: (value: string) => void }) {
  return (
    <div className="flex w-full items-center gap-2 max-w-xl mx-auto mb-8">
      <input
        type="text"
        onChange={(e) => changeInpValue(e.target.value)}
        placeholder="Search movies..."
        className="border px-3 py-2 rounded-xl flex-1 "
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded-xl">
        Search
      </button>
</div>
);
}

