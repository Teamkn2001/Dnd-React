import HomeLayout from "@/layouts/HomeLayout";
import HomePage from "@/pages/HomePage";
import PDFTest from "@/pages/PDFTest";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "/pdf", element: <PDFTest /> },
        ]
    }
])

export default function AppRouter() {
    return (
       <RouterProvider router={router} />
    )
}