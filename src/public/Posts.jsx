import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function getPosts() {
      try {
        let res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");

        let data = await res.json();

        setPosts(data.posts);
      } catch (error) {
        console.log(error);
      }
    }

    getPosts();
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Latest Posts</h1>

        <p className="mt-2 text-gray-500">Check out our most recent articles</p>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative">
              <img
                src={post.image}
                alt={post.title}
                className="h-64 w-full object-cover"
              />

              <span className="absolute left-4 top-4 rounded-lg bg-purple-700 px-3 py-1.5 text-sm text-white">
                {post.category}
              </span>
            </div>

            <div className="p-6">
              <p className="mb-3 text-sm text-gray-400">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>

              <h2 className="mb-4 text-xl font-bold text-gray-900">
                {post.title}
              </h2>

              <p className="mb-6 leading-7 text-gray-600">{post.excerpt}</p>

              <Link
                to={`/post/${post.id}`}
                className="inline-flex items-center gap-3 font-semibold text-purple-700 hover:text-purple-900"
              >
                Read more
                <FaArrowRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Posts;
