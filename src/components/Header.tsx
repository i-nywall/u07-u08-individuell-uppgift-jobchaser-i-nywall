import { Link } from "@tanstack/react-router";
import ThemeToggle from "@components/ThemeToggle";

export default function Header() {
  return (
    // Need to rethink this layout
    <div className="py-2 px-4 grid grid-cols-[auto_1fr_auto] gap-4">
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <nav className="justify-self-center flex gap-2 items-center">
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>
        <Link to="/about" className="[&.active]:font-bold">
          About
        </Link>
        <Link to="/jobs" className="[&.active]:font-bold">
          jobs
        </Link>
        {/*TODO: Make only one visible at a time*/}
        <Link to="/signin" className="[&.active]:font-bold">
          Sign In
        </Link>
        <Link to="/registration" className="[&.active]:font-bold">
          Register
        </Link>
      </nav>
      <div>
        <ThemeToggle />
      </div>
    </div>
  );
}
