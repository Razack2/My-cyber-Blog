export interface Post {
  title: string;
  slug: string;
  content: string;
  date: string;
}

export const posts: Post[] = [
  {
    title: "CS-50 Notes",
    slug: "csfifty",
    content: "This is the content of the first blog post.",
    date: "Since From 2025-09-06",
  },
  {
    title: "MIT Notes",
    slug: "mit",
    content: "This is the content of the second blog post.",
    date: "Since From 2025-09-06",
  },
  {
    title: "Cousera Notes",
    slug: "cousera",
    content: "This is the content of the third blog post.",
    date: "Since From 2025-09-06",
  },
];
