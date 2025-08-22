import { Link } from "react-router-dom";
import styles from "./PageNotFound.module.css";

const PageNotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src="/404.png" />
        <h2>این صفحه حذف شده یا وجود ندارد.</h2>
        <p>برای دیدن آگهی‌ها به صفحهٔ اصلی دیوار برگردید.</p>
        <Link to="/">
          <button>صفحهٔ اصلی دیوار</button>
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;
