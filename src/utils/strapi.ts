// cat > src/utils/strapi.ts << 'EOF'
const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

export async function fetchAPI(path: string) {
  const url = `${STRAPI_URL}/api${path}`;
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Strapi API error: ${response.statusText}`);
  }

  return response.json();
}

export interface Article {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  content: any[];
  category?: {
    name: string;
  };
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export async function getArticles(): Promise<Article[]> {
  const data = await fetchAPI("/articles?populate=*");
  return data.data;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const data = await fetchAPI(
    `/articles?filters[slug][$eq]=${slug}&populate=*`
  );
  return data.data[0] || null;
}
