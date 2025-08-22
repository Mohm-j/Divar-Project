import AllPostList from "../components/templates/AllPostList/AllPostList";
import CategoryForm from "../components/templates/CategoryForm/CategoryForm";
import CategoryList from "../components/templates/CategoryList/CategoryList";

const AdminPage = () => {
  return (
    <div>
      <AllPostList />
      <CategoryForm />
      <CategoryList />
    </div>
  );
};

export default AdminPage;
