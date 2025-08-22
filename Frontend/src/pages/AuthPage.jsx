import { useState } from "react";
import CheckOtpForm from "../components/templates/CheckOtp/CheckOtpForm";
import SendOtpForm from "../components/templates/SendOtp/SendOtpForm";

const AuthPage = () => {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  return (
    <div>
      {step === 1 && <SendOtpForm setStep={setStep} setMobile={setMobile} />}
      {step === 2 && <CheckOtpForm mobile={mobile} setStep={setStep} />}
    </div>
  );
};

export default AuthPage;
