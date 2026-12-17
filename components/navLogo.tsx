import Image from "next/image";
import Link from "next/link";

const NavLogo = () => {
  return (
    <Link className="flex items-center gap-2" href="/">
      <Image /* Dark Mode Logo*/
        className="hidden dark:block h-11 w-11"
        src="/as-white.svg"
        alt="Alchxmy logo"
        width={12}
        height={12}
        priority
      />
      <Image /* Light Mode Logo*/
        className="dark:hidden h-11 w-11"
        src="/as-black.svg"
        alt="Alchxmy logo"
        width={12}
        height={12}
        priority
      />
      <h1 className="font-black hidden sm:block font-mono">ALCHXMY STUDIO</h1>
    </Link>
  );
};

export default NavLogo;
