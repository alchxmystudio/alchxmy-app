import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center font-sans text-slate-900 dark:text-slate-50">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-10 px-4 sm:items-start">
          <section className="flex flex-col items-center gap-5 py-8 px-4 w-full">
            <div className="sm:w-[60%]">
              <p className="text-center">
                Building systems and structures that distribute power to the
                people that run them. Next stop:{" "}
                <span className="font-serif italic">mutual flourishing</span>.
              </p>
            </div>
            <div>
              <div className="border-solid border dark:border-white/75 px-5 py-2.5 rounded-md">
                Hop on 🚀
              </div>
            </div>
          </section>
        </main>
        <footer>
          <Link
            href="/log"
            className="text-slate-900/30 dark:text-amber-50/30 pb-5"
          >
            Last updated Dec 16, 1:05 PM
          </Link>
        </footer>
      </div>
    </>
  );
}
