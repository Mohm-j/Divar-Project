import styles from "./CategoryForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCategory } from "../../../services/admin";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { categorySchema } from "../../../validation/validationSchema";
import { toast } from "react-toastify";

const CategoryForm = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-categories"] });
      reset();
      toast.success("دسته‌بندی جدید با موفقیت ایجاد شد ");
    },
    onError: () => {
      toast.error("خطا در ایجاد دسته‌بندی ");
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(categorySchema),
  });

  const onSubmit = (data) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h3>دسته بندی جدید</h3>

      <label htmlFor="name">اسم دسته‌بندی</label>
      <input type="text" id="name" {...register("name")} />
      {errors.name && <p className={styles.error}>{errors.name.message}</p>}

      <label htmlFor="slug">اسلاگ</label>
      <input type="text" id="slug" {...register("slug")} />
      {errors.slug && <p className={styles.error}>{errors.slug.message}</p>}

      <label htmlFor="icon">آیکون</label>
      <input type="text" id="icon" {...register("icon")} />
      {errors.icon && <p className={styles.error}>{errors.icon.message}</p>}

      <button type="submit" disabled={isPending}>
        {isPending ? "در حال ارسال..." : "ایجاد"}
      </button>
    </form>
  );
};

export default CategoryForm;
