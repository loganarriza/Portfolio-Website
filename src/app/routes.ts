import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { WorkPage } from "./components/WorkPage";
import { GalleryPage } from "./components/GalleryPage";
import { ContactPage } from "./components/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "work", Component: WorkPage },
      { path: "gallery", Component: GalleryPage },
      { path: "contact", Component: ContactPage },
      {
        path: "*",
        Component: () => {
          return (
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="text-center">
                <h1
                  className="text-white text-[3rem] mb-4"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
                >
                  404
                </h1>
                <p className="text-white/40">Page not found</p>
              </div>
            </div>
          );
        },
      },
    ],
  },
]);
