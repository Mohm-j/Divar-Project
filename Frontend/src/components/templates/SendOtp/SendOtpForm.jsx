import { sendOtp } from "../../../services/auth";
import styles from "./sendOtpForm.module.css";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { sendOtpSchema } from "../../../validation/validationSchema";
import { toast } from "react-toastify";


const SendOtpForm = ({ setMobile, setStep }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(sendOtpSchema),
  });

  const onSubmit = async (data) => {
    const { response, error } = await sendOtp(data.mobile);

    if (response) {
      setMobile(data.mobile);
      setStep(2);
      toast.success("کد تایید ارسال شد ");
    }
    if (error) toast.error(error.message || "خطا در ارسال کد ");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <p className={styles.title}>ورود به حساب کاربری</p>
      <span>
        برای استفاده از امکانات دیوار , لطفا شماره موبایل خود را وارد کنید. کد
        تاییدیه به این شماره پیامک خواهد شد.
      </span>

      <label htmlFor="input">شماره موبایل خود را وارد کنید</label>
      <input
        type="text"
        id="input"
        placeholder="شماره موبایل"
        {...register("mobile")}
      />
      {errors.mobile && <p className={styles.error}>{errors.mobile.message}</p>}

      <button type="submit">ارسال کد تایید</button>
    </form>
  );
};

export default SendOtpForm;
