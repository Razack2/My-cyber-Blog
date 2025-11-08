import Link from "next/link";
import { posts } from "./data/post";
import type { NextPage } from "next";
import Layout from "./components/Layout";

const Home: NextPage = () => {
  return (
    <Layout title="Razack Cybersec Collection">
      <h2 className="text-2xl font-semibold mb-6">Latest Posts</h2>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="bg-grey-00 p-6 rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold mb-2">{post.title}</h3>
            <p className="text-gray-600 mb-2">{post.date}</p>
            <Link
              href={`/pages/${post.slug}`}
              className="text-blue-600 hover:underline"
            >
              Read More →
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
};
export default Home;
