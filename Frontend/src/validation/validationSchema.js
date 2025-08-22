import * as yup from "yup";

export const sendOtpSchema = yup.object().shape({
  mobile: yup
    .string()
    .required("شماره موبایل الزامی است")
    .matches(
      /^09\d{9}$/,
      "شماره موبایل معتبر نیست (باید با 09 شروع شود و 11 رقم باشد)"
    ),
});

export const checkOtpSchema = yup.object().shape({
  code: yup
    .string()
    .required("کد تایید الزامی است")
    .matches(/^\d{5}$/, "کد تایید باید ۵ رقم باشد"),
});

export const categorySchema = yup.object().shape({
  name: yup.string().max(20).required("اسم دسته‌بندی الزامی است"),
  slug: yup.string().required("اسلاگ الزامی است"),
  icon: yup.string().required("آیکون الزامی است"),
});

export const addPostSchema = yup.object().shape({
  title: yup
    .string()
    .max(25, "حداکثر ۲۵ کاراکتر مجاز است")
    .required("عنوان الزامی است"),
  content: yup.string().required("توضیحات الزامی است"),
  amount: yup
    .number()
    .typeError("قیمت باید عدد باشد")
    .positive("قیمت باید مثبت باشد")
    .max(999999999999, "حداکثر ۱۲ رقم مجاز است")
    .required("قیمت الزامی است"),
  city: yup
    .string()
    .max(10, "حداکثر ۱۰ کاراکتر مجاز است")
    .required("شهر الزامی است"),
  category: yup.string().required("انتخاب دسته‌بندی الزامی است"),
});
