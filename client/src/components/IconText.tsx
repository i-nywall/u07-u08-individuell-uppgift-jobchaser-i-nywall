export default function IconText({
  icon,
  text,
}: {
  icon: string;
  text: string;
}) {
  return (
    <div className="flex gap-1">
      <div className={`${icon} size-6`}></div>
      <span>{text}</span>
    </div>
  );
}
