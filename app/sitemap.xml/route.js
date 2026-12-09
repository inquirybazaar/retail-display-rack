import { getBlogs } from "@/data/blogs";
import { catalogue, categoryList } from "@/data/products";

const SITE_URL = "https://retaildisplayracks.in";

export const dynamic = "force-dynamic";

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const blogs = await getBlogs();
  const paths = [
    "/",
    "/products",
    "/about",
    "/contact",
    "/gallery",
    "/privacy-policy",
    "/terms-and-conditions",
    "/retail-display-in-delhi",
    "/retail-display-in-gurgaon",
    "/retail-display-in-noida",
    "/blogs",
    ...categoryList.map((category) => `/${category.slug}`),
    ...catalogue.map((product) => `/${product.slug}`),
    ...blogs.map((blog) => `/blogs/${encodeURIComponent(blog.permalink)}`),
  ];

  const urls = [...new Set(paths)]
    .map((path) => `<url><loc>${escapeXml(new URL(path, SITE_URL).href)}</loc></url>`)
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    }
  );
}