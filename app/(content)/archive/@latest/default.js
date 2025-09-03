import NewsList from "@/components/news-list";
import { getLatestNews } from "@/lib/news";

export default function LatestPage() {
  const latestNews = getLatestNews();

  return (
    <>
      <h2>Latest Page</h2>
      <ul className="news-list">
        <NewsList news={latestNews} />
      </ul>
    </>
  );
}
