import { redirect } from "next/navigation";
import { siteGrowth } from "@/lib/site/data";

export const dynamic = "force-dynamic";

/** One stable address for "take the Pattern Check": sends the visitor to this website's live check. */
export default async function PatternCheck() {
  const g = await siteGrowth();
  redirect(g?.slug ? `/q/${g.slug}` : "/free-resource");
}
