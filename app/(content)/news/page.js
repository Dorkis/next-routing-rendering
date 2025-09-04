import NewsList from "@/components/news-list";
import { getAllNews } from "@/lib/news";

export default async function NewsListPage() {
  
  const news = await getAllNews();

  return (
    <>
      <h1>News page</h1>
      <ul className="news-list">
        <NewsList news={news} />
      </ul>
    </>
  );
}
