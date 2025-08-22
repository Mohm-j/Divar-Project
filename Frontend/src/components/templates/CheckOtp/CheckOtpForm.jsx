import { useNavigate } from "react-router-dom";
import { checkOtp } from "../../../services/auth";
import { setCookie } from "../../../utils/cookie";
import { useQueryClient } from "@tanstack/react-query";

import styles from "./checkOtpForm.module.css";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { checkOtpSchema } from "../../../validation/validationSchema";
import { toast } from "react-toastify";

const CheckOtpForm = ({ setStep, mobile }) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(checkOtpSchema),
  });

  const onSubmit = async (data) => {
    const { response, error } = await checkOtp(mobile, data.code);

    if (response) {
      setCookie(response.data);
      queryClient.invalidateQueries(["profile"]);
      navigate("/");
      toast.success("ورود با موفقیت انجام شد ");
    }
    if (error) {
      toast.error(error.message || "کد وارد شده معتبر نیست ");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <p className={styles.title}>تایید کد پیامک شده</p>
      <span>کد پیامک شده به شماره {mobile} را وارد کنید</span>

      <label htmlFor="input">کد تایید را وارد کنید</label>
      <input
        type="text"
        id="input"
        placeholder="کد تایید"
        {...register("code")}
      />
      {errors.code && <p className={styles.error}>{errors.code.message}</p>}

      <div className={styles.actions}>
        <button type="submit">ورود</button>
        <button type="button" onClick={() => setStep(1)}>
          تغییر شماره موبایل
        </button>
      </div>
    </form>
  );
};

export default CheckOtpForm;
