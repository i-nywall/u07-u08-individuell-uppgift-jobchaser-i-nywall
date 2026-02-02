export default function Search({
  searchTerm,
  setSearchTerm,
}: {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <div className="bg-black rounded-full py-4 px-8 text-white grid grid-cols-[auto_1fr] gap-2 items-center border-4 border-black focus-within:border-blue-500">
      <div className="i-heroicons:magnifying-glass text-xl"></div>
      <input
        type="text"
        placeholder="Search jobs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="bg-transparent outline-none"
      />
    </div>
  );
}
