export default function Badge({ text }: { text: string }) {
  return (
    <div className="bg-green-300 text-gray-800 px-2 py-1 rounded-full text-sm font-medium">
      <span>{text}</span>
    </div>
  );
}
