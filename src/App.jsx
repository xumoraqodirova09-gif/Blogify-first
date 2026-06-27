import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// Layouts
import PublicLayout from "./components/layouts/PublicLayout";
import AuthLayout from "./components/layouts/AuthLayout";
import AdminLayout from "./components/layouts/AdminLayout";
// pages
import Home from "./components/pages/public/Home";
function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <PublicLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/posts",
          element: <Posts />,
        },
        {
          path: "/posts/:id",
          element: <PostDetail />,
        },
      ],
    },
    {
      path: "auth",
      element: <AuthLayout />,
    },
    {
      path: "/admin",
      element: <AdminLayout />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: "createPost",
          element: <CreatePost />,
        },
        {
          path: "updatePost",
          element: <UpdatePost />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
