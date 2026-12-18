import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/public/page-placeholder";
import { getDictionary, getLocale, getI18n } from "@/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = getDictionary(await getLocale());
  return pageMetadata({
    path: "/blog/[slug]",
    title: t.blogPage.article,
    image: "/og-blog-article", // Image Open Graph pour les articles de blog
  });
}

export default async function ArticleDetailPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const [{ slug }, { t }] = await Promise.all([params, getI18n()]);
  return <PagePlaceholder title={`${t.blogPage.article} : ${slug}`} />;
}
