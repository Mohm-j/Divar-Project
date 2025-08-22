import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePost, getAllPost } from "../../../services/user";
import Loader from "../../modules/Loader";
import { sp } from "../../../utils/numbers";
import { toast } from "react-toastify";

import styles from "../PostList/PostList.module.css";
import { useNavigate } from "react-router-dom";

const AllPostList = () => {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const { data, isPending, error } = useQuery({
    queryKey: ["all-post-list"],
    queryFn: getAllPost,
  });

  if (error) toast.error("خطا در دریافت لیست همه آگهی‌ها ❌");

  const { mutate } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-post-list"] });

      toast.success("آگهی با موفقیت حذف شد ");
    },
    onError: () => {
      toast.error("خطا در حذف آگهی ");
    },
  });

  return (
    <div className={styles.list}>
      {isPending ? (
        <Loader />
      ) : (
        <>
          <h3>همه آگهی‌ها (مدیریت)</h3>
          {data?.posts?.map((post) => (
            <div key={post._id} className={styles.post}>
              <img
                src={
                  post.images && post.images.length > 0
                    ? `${import.meta.env.VITE_BASE_URL}${post.images[0]}`
                    : "/no-image.jpg"
                }
                alt={post.options.title}
              />
              <div
                onClick={() => navigate(`/post/${post._id}`)}
                style={{ cursor: "pointer" }}
              >
                <p>{post.options.title}</p>
                <span>{post.options.content}</span>
              </div>
              <div className={styles.price}>
                <p>{new Date(post.createdAt).toLocaleDateString("fa-IR")}</p>
                <span>{sp(post.amount)} تومان</span>
              </div>
              <button onClick={() => mutate(post._id)}>X</button>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default AllPostList;
