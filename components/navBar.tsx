import Link from "next/link";
import NavLogo from "./navLogo";

export default function Navigation() {
  return (
    <div className="py-5 flex max-sm:flex-col gap-5 justify-between items-center dark:bg-[#1e1e1e] bg-[#ffffff]">
      <div className="flex items-center gap-1">
        <NavLogo />
      </div>
      <div>
        <nav className="flex gap-6 font-mono">
          <Link href="/manifesto">MANIFESTO</Link>
          <Link href="/lab">LABORATORY</Link>
          <Link href="/compendium">COMPENDIUM</Link>
        </nav>
      </div>
    </div>
  );
}
