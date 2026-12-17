import { getBlogs } from "@/data/blogs";
import { catalogue, categoryList } from "@/data/products";

const BASE_URL = "https://retaildisplayracks.in";

const staticPages = [
  "",
  "/about",
  "/blogs",
  "/contact",
  "/display-steel-rack-manufacturer-india",
  "/gallery",
  "/privacy-policy",
  "/products",
  "/display-steel-rack-manufacturer-in-delhi",
  "/display-steel-rack-manufacturer-in-ghaziabad",
  "/display-steel-rack-manufacturer-in-gurgaon",
  "/display-steel-rack-manufacturer-in-noida",
  "/terms-and-conditions",
];

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const blogPosts = await getBlogs();

  const pages = [
    ...staticPages.map((path) => ({ path })),
    ...catalogue.map((product) => ({ path: `/${product.slug}` })),
    ...categoryList.map((category) => ({ path: `/${category.slug}` })),
    ...blogPosts.map((blog) => ({
      path: `/blogs/${encodeURIComponent(blog.permalink)}`,
      lastModified: blog.date ? new Date(blog.date) : undefined,
    })),
  ];

  return pages.map(({ path, lastModified }) => ({
    url: new URL(path, BASE_URL).toString(),
    ...(lastModified && !Number.isNaN(lastModified.getTime()) ? { lastModified } : {}),
  }));
}
