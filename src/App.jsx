import React, { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import PublicLayouth from "./layouts/PublicLayouth";
import Home from "./public/Home";
import Posts from "./public/Posts";
import PostDetail from "./public/PostDetail";

import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";

import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminPosts from "./pages/admin/AdminPosts";
import CreatePost from "./pages/admin/CreatePost";

import PageNotFound from "./public/PageNotFound";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayouth />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts", element: <Posts /> },
      { path: "post/:id", element: <PostDetail /> },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [{ index: true, element: <Login /> }],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "posts", element: <AdminPosts /> },
      { path: "pcreatepost", element: <CreatePost /> },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        const res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");

        if (!res.ok) {
          throw new Error("API da muammo");
        }

        const data = await res.json();
        setProducts(data.posts);
      } catch (error) {
        console.log(error);
      }
    }

    getData();
  }, []);

  console.log(products);

  return <RouterProvider router={routes} />;
}

export default App;
