import { useEffect } from "react";
import Header from "../../components/Header/Header.jsx";
import { Layout } from "../../components/Layout/Layout.jsx";
import { userCurrent } from "../../redux/auth/operations.js";
import ScreensPage from "../ScreensPage/ScreensPage.jsx";
import s from "./HomePage.module.css";
import { useDispatch, useSelector } from "react-redux";
import { selectIsLoggedIn, selectUser } from "../../redux/auth/selectors.js";

const HomePage = () => {
  const user = useSelector(selectUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isLoggedIn && !user) {
      dispatch(userCurrent());
    }
  }, [isLoggedIn, user, dispatch]);

  return (
    <div className={s.cont}>
      <Layout>
        <div className={s.testcont}>
          <Header />
          <ScreensPage />
        </div>
      </Layout>
    </div>
  );
};

export default HomePage;
