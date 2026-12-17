const Manifesto = () => {
  return (
    <main>
      <section>
        <header className="pt-10">
          <h1 className="text-5xl sm:text-8xl font-serif text-right">
            The
            <br />
            Manifesto
          </h1>
        </header>
      </section>
      <article className="pl-4 pt-8 flex flex-col gap-5">
        <span>Updated: Wed, Dec 16, 2026, 9:30am, Los Angeles, CA</span>
        <ul className="list-disc pl-5">
          <li>Empowering individuals, partnerships, and small businesses</li>
          <li>
            Redistributing wealth and power to create conditions of mutual
            flourishing
          </li>
          <li>
            Building systems and structures that maintain sovereignty of every
            societal building block
          </li>
        </ul>
        <p>
          For centuries, a minority group of the population has controlled the
          means of production such that they receive a surplus of value.
        </p>
      </article>
    </main>
  );
};

export default Manifesto;
