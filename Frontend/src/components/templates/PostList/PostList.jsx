import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePost, getPost } from "../../../services/user";
import Loader from "../../modules/Loader";
import { sp } from "../../../utils/numbers";
import styles from "./PostList.module.css";
import { toast } from "react-toastify";

const PostList = () => {
  const queryClient = useQueryClient();

  const { data, isPending, error } = useQuery({
    queryKey: ["my-post-list"],
    queryFn: getPost,
  });

  if (error) toast.error("خطا در دریافت لیست آگهی‌ها ");

  const { mutate } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-post-list"] });
      toast.success("آگهی حذف شد ");
    },
    onError: () => {
      toast.error("خطا در حذف آگهی ");
    },
  });

  console.log(data);

  return (
    <div className={styles.list}>
      {isPending ? (
        <Loader />
      ) : (
        <>
          <h3>آگهی های شما</h3>
          {data?.posts.map((post) => (
            <div key={post._id} className={styles.post}>
              <img
                src={
                  post.images && post.images.length > 0
                    ? `${import.meta.env.VITE_BASE_URL}${post.images[0]}`
                    : "/no-image.jpg"
                }
              />
              <div>
                <p>{post.options?.title || "بدون عنوان"}</p>
                <span>{post.options?.content || "بدون توضیحات"}</span>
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

export default PostList;
