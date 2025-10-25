import { createFileRoute } from "@tanstack/react-router";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import { getArticleBySlug } from "../utils/strapi";

export const Route = createFileRoute("/articles_/$slug")({
  loader: async ({ params }) => {
    const article = await getArticleBySlug(params.slug);
    if (!article) {
      throw new Error("Article not found");
    }
    return { article };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();

  return (
    <div className="container mx-auto px-4 py-8">
      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-5xl font-bold mb-4">{article.title}</h1>
          {article.category && (
            <span className="inline-block px-4 py-2 text-sm bg-blue-100 text-blue-800 rounded-full">
              {article.category.name}
            </span>
          )}
        </header>

        <div className="prose prose-lg max-w-none">
          <BlocksRenderer content={article.content} />
        </div>
      </article>
    </div>
  );
}
