// cat > (src / routes / articles.tsx) << "EOF";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getArticles, type Article } from "../utils/strapi";

export const Route = createFileRoute("/articles")({
  loader: async () => {
    const articles = await getArticles();
    return { articles };
  },
  component: ArticlesPage,
});

function ArticlesPage() {
  const { articles } = Route.useLoaderData();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Artiklar</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article: Article) => (
          <Link
            key={article.id}
            to="/articles/$slug"
            params={{ slug: article.slug }}
            className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">{article.title}</h2>
            {article.category && (
              <span className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                {article.category.name}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
