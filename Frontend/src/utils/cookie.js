export const setCookie = (token) => {
  document.cookie = `accessToken=${token.accessToken};path=/;max-age=${
    1 * 24 * 60 * 60
  }`;
  document.cookie = `refreshToken=${token.refreshToken};path=/;max-age=${
    30 * 24 * 60 * 60
  }`;
};

export const getCookie = (cookieName) => {
  return document.cookie
    .split(";")
    .find((token) => token.trim().split("=")[0] === cookieName)
    ?.split("=")[1];
};


export const deleteCookie = (cookieName) => {
  document.cookie = `${cookieName}=; path=/; max-age=0`;
};