import Link from "next/link";
import NavLogo from "./navLogo";

export default function Navigation() {
  return (
    <div className="py-3 flex justify-between items-center sticky top-0">
      <div className="flex items-center gap-1">
        <NavLogo />
      </div>
      <div>
        <nav className="flex gap-6">
          <Link href="/manifesto">Manifesto</Link>
          <Link href="/lab">Laboratory</Link>
          <Link href="/compendium">Compendium</Link>
        </nav>
      </div>
    </div>
  );
}
