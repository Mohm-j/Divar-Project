import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile } from "../services/user";
import { deleteCookie } from "../utils/cookie";

const Header = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });

  const logoutHandler = () => {
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    queryClient.removeQueries(["profile"]);
    navigate("/");
  };

  return (
    <header className={styles.header}>
      <div>
        <Link to="/">
          <img src="/divar.svg" className={styles.logo} />
        </Link>
        <span className={styles.location}>
          <img src="/location.svg" />
          <p>تهران</p>
        </span>
      </div>
      <div>
        <Link to="/dashboard">
          <span>
            <img src="/profile.svg" />
            <p>دیوار من</p>
          </span>
        </Link>
        {user?.role === "ADMIN" && (
          <Link to="/admin">
            <span>
              <img src="/admin.svg" className={styles.adminIcon} />
              <p>پنل ادمین</p>
            </span>
          </Link>
        )}
        {user ? (
          <button onClick={logoutHandler} className={styles.button}>
            خروج
          </button>
        ) : (
          <Link to="/auth" className={styles.button}>
            ورود
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
