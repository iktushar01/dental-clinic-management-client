import Link from "next/link";

const Navbar = () => {
  return (
    <header className="border-b">
      <nav className="mx-auto flex w-full max-w-6xl items-center gap-6 px-4 py-3">
        <Link href="/">Home</Link>
        <Link href="/patients">Patients</Link>
      </nav>
    </header>
  );
};

export default Navbar;