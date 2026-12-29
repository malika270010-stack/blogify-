import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";

function PostDetail() {
  const { id } = useParams();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getPosts() {
      try {
        let res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");

        let data = await res.json();

        setPosts(data.posts);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    getPosts();
  }, []);

  const findItem = posts.find((post) => String(post.id) === id);

  if (loading) {
    return <p className="p-10">Loading...</p>;
  }

  if (!findItem) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900">Post not found!</h1>

        <Link
          to="/posts"
          className="mt-5 inline-flex items-center gap-2 text-purple-700"
        >
          <FaArrowLeft />
          Back to posts
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Link
        to="/posts"
        className="mb-8 inline-flex items-center gap-2 font-medium text-purple-700 hover:text-purple-900"
      >
        <FaArrowLeft />
        Back to posts
      </Link>

      <img
        src={findItem.image}
        alt={findItem.title}
        className="mb-8 h-80 w-full rounded-2xl object-cover"
      />

      <span className="rounded-lg bg-purple-700 px-3 py-1.5 text-sm text-white">
        {findItem.category}
      </span>

      <p className="mb-3 mt-5 text-sm text-gray-500">
        {new Date(findItem.createdAt).toLocaleDateString()}
      </p>

      <h1 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
        {findItem.title}
      </h1>

      <p className="mb-6 text-lg leading-8 text-gray-600">{findItem.excerpt}</p>
    </article>
  );
}

export default PostDetail;
