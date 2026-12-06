export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://tooris.app";
  return [{ url: base, lastModified: new Date() }];
}
