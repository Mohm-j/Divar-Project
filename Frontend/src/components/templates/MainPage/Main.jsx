import styles from "./Main.module.css";
import { sp } from "../../../utils/numbers";
import { useNavigate } from "react-router-dom";

const Main = ({ posts, selectedCategory, categories }) => {
  const navigate = useNavigate();

  const selectedCategoryId = selectedCategory
    ? categories.find((category) => category.slug === selectedCategory)?._id
    : null;

  const filteredPosts = selectedCategoryId
    ? posts.posts.filter((post) => post.category === selectedCategoryId)
    : posts.posts;

  return (
    <div className={styles.container}>
      {filteredPosts.map((post) => (
        <div
          key={post._id}
          className={styles.card}
          onClick={() => navigate(`/post/${post._id}`)}
          style={{ cursor: "pointer" }}
        >
          <div className={styles.title}>
            <p>{post.options?.title || "بدون عنوان"}</p>
            <p>{sp(post.amount)}</p>
            <span>{post.options?.city || "بدون عنوان"}</span>
          </div>
          <div className={styles.image}>
            <img
              src={
                post.images && post.images.length > 0
                  ? `${import.meta.env.VITE_BASE_URL}${post.images[0]}`
                  : "/no-image.jpg"
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Main;
