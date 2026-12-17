import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { getArticleData } from "@/lib/articles";
import { Suspense } from "react";

// The shell: no awaiting here, so it can be prerendered
const Article = ({ params }: { params: Promise<{ slug: string }> }) => {
  return (
    <section className="mx-auto w-[90%] sm:w-1/2 mt-20 flex flex-col gap-5">
      <Suspense fallback={<p>loading article…</p>}>
        <ArticleContent params={params} />
      </Suspense>
    </section>
  );
};

// The dynamic part: awaits the params and the data
const ArticleContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const articleData = await getArticleData(slug);

  return (
    <>
      <div className="flex justify-between">
        <Link
          href="/compendium"
          className="flex flex-row gap-1 place-items-center"
        >
          <ArrowLeftIcon width={20} />
          <p>return to compendium</p>
        </Link>
        <p>{articleData.date.toString()}</p>
      </div>
      <article
        className="article"
        dangerouslySetInnerHTML={{ __html: articleData.contentHtml }}
      />
    </>
  );
};

export default Article;
