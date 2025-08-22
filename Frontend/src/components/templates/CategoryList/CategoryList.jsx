import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteCategory, getCategory } from "../../../services/admin";
import Loader from "../../modules/Loader";
import styles from "./CategoryList.module.css";
import { toast } from "react-toastify";

const CategoryList = () => {
  const queryClient = useQueryClient();

  const { data, isPending, error } = useQuery({
    queryKey: ["get-categories"],
    queryFn: getCategory,
  });

  if (error) toast.error("خطا در دریافت لیست دسته‌بندی‌ها ");

  const { mutate } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-categories"] });
      toast.success("دسته‌بندی حذف شد ");
    },
    onError: () => {
      toast.error("خطا در حذف دسته‌بندی ");
    },
  });

  console.log({ data, isPending });

  return (
    <div className={styles.list}>
      {isPending ? (
        <Loader />
      ) : (
        data.data.map((i) => (
          <div key={i._id} className={styles.main}>
            <div className={styles.right}>
              <img src={`/${i.icon}.svg`} />
              <h5>{i.name}</h5>
            </div>
            <div className={styles.left}>
              <p>slug : {i.slug}</p>
              <button onClick={() => mutate(i._id)}>X</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CategoryList;
