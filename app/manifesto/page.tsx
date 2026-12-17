const Manifesto = () => {
  return (
    <main className="max-w-2xl mx-auto">
      <section>
        <header className="pt-10">
          <h1 className="text-5xl sm:text-8xl font-serif text-right">
            The
            <br />
            Manifesto
          </h1>
        </header>
      </section>
      <section className="pl-4 pt-8 flex flex-col gap-5">
        <span>Last Updated: Thu, Dec 17, 2026, 11:36am, Los Angeles, CA</span>
        <p>
          The Hero&apos;s Journey often begins when the hero experiences an
          ache. Something in their normal world reveals a glimmer of something
          different. Oftentimes, it&apos;s a desire for an experience more free,
          more magical than they have right now. It&apos;s a vision strong
          enough to kickstart an adventure into the unknown where they
          inevitably meet fellow travelers and helpful guides.
        </p>
        <p>
          This, I believe, is the beginning of some kind of adventure of my own.
          And this page will keep track of the evolution of the ache that guides
          me.
        </p>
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
        <h2 className="font-mono">Important Quotes I Want to Remember:</h2>
        <p>
          We lost ourselves. We lost our dream. In the pursuit of great, we
          failed to do good. — Viktor, <span className="italic">Arcane</span>
        </p>
      </section>
    </main>
  );
};

export default Manifesto;
