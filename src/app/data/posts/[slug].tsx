import Link from "next/link";
import { posts, Post } from "../post";
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Layout from "../../components/Layout";

interface PostProps {
  post: Post;
}

const PostPage: NextPage<PostProps> = ({ post }) => {
  return (
    <Layout title={post.title}>
      <p className="text-gray-500 mb-6">{post.date}</p>
      <p className="text-gray-800 mb-8">{post.content}</p>
      <Link href="/" className="text-blue-600 hover:underline">
        ← Back to Home
      </Link>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = posts.map((post) => ({ params: { slug: post.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<PostProps> = async ({ params }) => {
  const post = posts.find((p) => p.slug === params?.slug);
  return { props: { post: post! } };
};

export default PostPage;
