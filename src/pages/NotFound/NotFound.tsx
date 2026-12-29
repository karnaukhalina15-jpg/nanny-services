import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <p className={styles.code}>404</p>

        <h1>Oops! Page not found</h1>

        <p className={styles.description}>
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link to="/" className={styles.button}>
          Go to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
