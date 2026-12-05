import { redirect } from "next/navigation";
import { siteData, sitePosts } from "@/lib/site/data";

export const dynamic = "force-dynamic";

/** The menu's "Article" link: opens the newest note in the article template, or the index when there is none. */
export default async function LatestArticle() {
  const { g } = await siteData();
  const { posts } = await sitePosts(g?.userId);
  redirect(posts[0] ? `/journal/${posts[0].slug}` : "/journal");
}
