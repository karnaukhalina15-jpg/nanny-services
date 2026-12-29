import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.header}>
          <Header />
        </div>

        <div className={styles.content}>
          <div className={styles.textBlock}>
            <h1>Make Life Easier for the Family:</h1>
            <p>Find Babysitters Online for All Occasions</p>

            <Link to="/nannies" className={styles.getStarted}>
              Get started{" "}
              <span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <use href="/symbol-defs.svg#icon-arrow-up-right" />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.checkIcon}>✓</div>
          <div>
            <p>Experienced nannies</p>
            <strong>15,000</strong>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
