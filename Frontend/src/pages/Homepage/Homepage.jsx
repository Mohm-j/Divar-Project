import { useQuery } from "@tanstack/react-query";
import Main from "../../components/templates/MainPage/Main";
import Sidebar from "../../components/templates/Sidebar/Sidebar";
import { getAllPost } from "../../services/user";
import Loader from "../../components/modules/Loader";
import { getCategory } from "../../services/admin";
import { useSearchParams } from "react-router-dom";

import styles from "./Homepage.module.css";

const Homepage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category");

  const { data: posts, isPending: postLoading } = useQuery({
    queryKey: ["post-list"],
    queryFn: getAllPost,
    refetchOnMount: "always",
  });

  const { data: categories, isPending: categoriesLoading } = useQuery({
    queryKey: ["get-categories"],
    queryFn: getCategory,
  });

  if (postLoading || categoriesLoading) return <Loader />;

  return (
    <div className={styles.homepage}>
      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={(slug) => {
          if (slug) {
            setSearchParams({ category: slug });
          } else {
            setSearchParams({});
          }
        }}
      />
      <Main
        posts={posts}
        selectedCategory={selectedCategory}
        categories={categories.data}
      />
    </div>
  );
};

export default Homepage;
