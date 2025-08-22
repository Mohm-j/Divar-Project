import { Navigate, Route, Routes } from "react-router-dom";
import Homepage from "../pages/Homepage/Homepage";
import AuthPage from "../pages/AuthPage";
import DashboardPage from "../pages/DashboardPage";
import AdminPage from "../pages/AdminPage";
import NotFound from "../pages/404";
import Loader from "../components/modules/Loader";

import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../services/user";
import PostDetailPage from "../pages/PostDetailPage";

const Router = () => {
  const { data, isPending } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });

  if (isPending) return <Loader />;

  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route
        path="/auth"
        element={!data ? <AuthPage /> : <Navigate to="/" />}
      />
      <Route
        path="/dashboard"
        element={data ? <DashboardPage /> : <Navigate to="/auth" />}
      />
      <Route
        path="/admin"
        element={
          data && data.role === "ADMIN" ? <AdminPage /> : <Navigate to="/" />
        }
      />
      <Route path="*" element={<NotFound />} />
      <Route path="/post/:id" element={<PostDetailPage />} />
    </Routes>
  );
};

export default Router;
