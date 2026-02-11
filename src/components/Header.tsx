import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <div className="p-2 grid grid-cols-[auto_1fr] gap-4">
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <nav className="justify-self-end flex gap-2 items-center">
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>
        <Link to="/about" className="[&.active]:font-bold">
          About
        </Link>
      </nav>
    </div>
  );
}
