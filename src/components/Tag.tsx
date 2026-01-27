export default function Tag({text}: {text: string}) {
  return (
    <div className="border border-gray-300 text-gray-800 px-2 py-1 rounded-full text-sm font-medium">
      <span>{text}</span>
    </div>
  );
}
