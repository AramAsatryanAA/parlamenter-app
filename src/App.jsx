import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router";

import Layout from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";
import NFCPage from "@/pages/NFCPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/nfc",
        element: <NFCPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
