import styles from "./Sidebar.module.css";

const Sidebar = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className={styles.sidebar}>
      <h4>دسته ها</h4>
      <ul>
        <li
          onClick={() => setSelectedCategory(null)}
          className={!selectedCategory ? styles.active : ""}
        >
          همه آگهی‌ها
        </li>
        {categories.data.map((category) => (
          <li
            key={category._id}
            onClick={() => setSelectedCategory(category.slug)} 
            className={selectedCategory === category.slug ? styles.active : ""}
          >
            <img src={`${category.icon}.svg`} />
            <p>{category.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
