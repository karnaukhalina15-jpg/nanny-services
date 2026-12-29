import styles from "./Loader.module.css";

interface LoaderProps {
  text?: string;
}

const Loader = ({ text = "Loading..." }: LoaderProps) => {
  return (
    <div className={styles.loaderContainer} role="status" aria-live="polite">
      <div className={styles.spinner}>
        <span className={styles.dot}></span>
      </div>
      <p className={styles.text}>{text}</p>
    </div>
  );
};

export default Loader;
