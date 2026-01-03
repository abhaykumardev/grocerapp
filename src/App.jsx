import React from "react";
import "./App.css";
import Home from "./component/home/Home";
import Fruits from "./component/Fruits/Fruits";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dairy from "./component/Dairy/Dairy";
import Seafood from "./component/Seafood/Seafood";
import Allproduct from "./component/Allproduct/Allproduct";
import Layout from "./component/Layout/Layout";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home/>
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },
        {
          path: "/Dairy",
          element: <Dairy />,
        },
        {
          path: "/Seafood",
          element: <Seafood />,
        },
        {
          path: "/Allproduct",
          element: <Allproduct />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
