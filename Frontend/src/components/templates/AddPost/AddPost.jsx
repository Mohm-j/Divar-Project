import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCategory } from "../../../services/admin";
import { addPost } from "../../../services/user";
import styles from "./AddPost.module.css";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { addPostSchema } from "../../../validation/validationSchema";
import { toast } from "react-toastify";

const AddPost = () => {
  const queryClient = useQueryClient();

  const { data, error } = useQuery({
    queryKey: ["get-categories"],
    queryFn: getCategory,
  });
  
  if (error) toast.error("خطا در دریافت دسته‌بندی‌ها");

  const { mutate, isPending } = useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-post-list"] });
      
      reset();
      toast.success("آگهی با موفقیت ثبت شد ");
    },
    onError: () => {
      toast.error("خطا در ثبت آگهی ");
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addPostSchema),
  });

  const onSubmit = (formValues) => {
    const formData = new FormData();
    for (let key in formValues) {
      if (key === "images") {
        formData.append("images", formValues.images[0]);
      } else {
        formData.append(key, formValues[key]);
      }
    }
    mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h3>افزودن آگهی</h3>

      <label htmlFor="title">عنوان</label>
      <input type="text" id="title" {...register("title")} />
      {errors.title && <p className={styles.error}>{errors.title.message}</p>}

      <label htmlFor="content">توضیحات</label>
      <textarea id="content" {...register("content")} />
      {errors.content && (
        <p className={styles.error}>{errors.content.message}</p>
      )}

      <label htmlFor="amount">قیمت</label>
      <input type="number" id="amount" {...register("amount")} />
      {errors.amount && <p className={styles.error}>{errors.amount.message}</p>}

      <label htmlFor="city">شهر</label>
      <input type="text" id="city" {...register("city")} />
      {errors.city && <p className={styles.error}>{errors.city.message}</p>}

      <label htmlFor="category">دسته‌بندی</label>
      <select id="category" {...register("category")}>
        <option value="">یک دسته‌بندی انتخاب کنید</option>
        {data?.data.map((i) => (
          <option key={i._id} value={i._id}>
            {i.name}
          </option>
        ))}
      </select>
      {errors.category && (
        <p className={styles.error}>{errors.category.message}</p>
      )}

      <label htmlFor="images">عکس</label>
      <input type="file" id="images" {...register("images")} />
      {errors.images && <p className={styles.error}>{errors.images.message}</p>}

      <button type="submit" disabled={isPending}>
        {isPending ? "در حال ارسال..." : "ایجاد"}
      </button>
    </form>
  );
};

export default AddPost;
