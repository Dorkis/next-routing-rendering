import NewsList from "@/components/news-list";
import { getLatestNews } from "@/lib/news";

export default async function LatestPage() {
  const latestNews = await getLatestNews();

  return (
    <>
      <h2>Latest Page</h2>
      <ul className="news-list">
        <NewsList news={latestNews} />
      </ul>
    </>
  );
}
