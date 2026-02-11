export default function Tag({text}: {text: string}) {
  return (
    <div className="border light:border-gray-300 dark:border-neutral-500 light:text-gray-800 dark:text-blue-200 px-2 py-1 rounded-full text-sm font-medium">
      <span>{text}</span>
    </div>
  );
}
