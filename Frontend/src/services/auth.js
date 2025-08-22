import API from "../configs/api";

export const sendOtp = async (mobile) => {
  try {
    const response = await API.post("auth/send-otp", { mobile });
    return { response };
  } catch (error) {
    return { error: error.response?.data || error.message };
  }
};

export const checkOtp = async (mobile, code) => {
  try {
    const response = await API.post("auth/check-otp", { mobile, code });
    return { response };
  } catch (error) {
    return { error: error.response?.data || error.message };
  }
};
