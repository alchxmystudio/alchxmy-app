import ArticleItemList from "@/components/articleListItem";
import { getCategorisedArticles } from "@/lib/articles";

const Compendium = () => {
  const articles = getCategorisedArticles();

  return (
    <>
      <main className="flex flex-col gap-5 max-w-2xl mx-auto">
        <header className="pt-10">
          <h1 className="text-5xl sm:text-8xl font-serif text-right">
            The Compendium
          </h1>
        </header>
        <section>
          <p className="pt-8">
            A collection of resources that we have found from various corners of
            the cosmos or forged from our own experiences to assist in our
            liminal explorations.
          </p>
        </section>
        <section className="md:grid md:grid-cols-2 flex flex-col gap-10">
          {articles !== null &&
            Object.keys(articles).map((article) => (
              <ArticleItemList
                category={article}
                articles={articles[article]}
                key={article}
              />
            ))}
        </section>
      </main>
    </>
  );
};

export default Compendium;
