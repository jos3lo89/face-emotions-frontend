import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import PhotoEmotion from "../pages/PhotoEmotion";
import FaceEmotions from "../pages/FaceEmotions";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <FaceEmotions />,
      },
      {
        path: "/photo",
        element: <PhotoEmotion />,
      },
    ],
  },
]);
