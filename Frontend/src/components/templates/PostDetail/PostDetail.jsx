import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPostById } from "../../../services/user";
import Loader from "../../modules/Loader";
import { sp } from "../../../utils/numbers";

import styles from "./PostDetail.module.css";

const PostDetailPage = () => {
  const { id } = useParams();

  const { data, isPending } = useQuery({
    queryKey: ["post-detail", id],
    queryFn: () => getPostById(id),
  });

  if (isPending) return <Loader />;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.image}>
          {data?.post?.images?.length > 0 ? (
            <img
              src={`${import.meta.env.VITE_BASE_URL}${data?.post.images[0]}`}
              alt={data?.post.options.title}
              className={styles.image}
            />
          ) : (
            <img src="/no-image.jpg" alt="no-image" className={styles.image} />
          )}
        </div>

        <div className={styles.content}>
          <h2 >{data?.post.options.title}</h2>
          <p className={styles.description}>{data?.post.options.content}</p>
          <p className={styles.price}>قیمت: {sp(data?.post.amount)} تومان</p>
          <p className={styles.city}>شهر: {data?.post.options.city}</p>
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;
