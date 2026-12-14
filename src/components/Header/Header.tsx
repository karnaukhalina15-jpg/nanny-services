import { useState } from "react";
import { NavLink } from "react-router-dom";

import Modal from "../Modal/Modal";
import LoginForm from "../LoginForm/LoginForm";
import RegisterForm from "../RegisterForm/RegisterForm";

import { useAuth } from "../../context/AuthContext";

import styles from "./Header.module.css";

type ModalType = "login" | "register" | null;

const Header = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const { user, logout, loading } = useAuth();

  const closeModal = () => setActiveModal(null);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <NavLink to="/" className={styles.logo}>
            Nanny.Services
          </NavLink>

          <div className={styles.block}>
            <nav className={styles.navigation}>
              <NavLink to="/" className={styles.link}>
                Home
              </NavLink>

              <NavLink to="/nannies" className={styles.link}>
                Nannies
              </NavLink>
            </nav>

            <div className={styles.auth}>
              {!loading && (
                <>
                  {user ? (
                    <>
                      <NavLink to="/favorites" className={styles.link}>
                        Favorites
                      </NavLink>

                      <button
                        className={styles.loginButton}
                        onClick={handleLogout}
                      >
                        Log Out
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className={styles.loginButton}
                        onClick={() => setActiveModal("login")}
                      >
                        Log In
                      </button>

                      <button
                        className={styles.registerButton}
                        onClick={() => setActiveModal("register")}
                      >
                        Registration
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {activeModal === "login" && (
        <Modal onClose={closeModal}>
          <LoginForm onSuccess={closeModal} />
        </Modal>
      )}

      {activeModal === "register" && (
        <Modal onClose={closeModal}>
          <RegisterForm onSuccess={closeModal} />
        </Modal>
      )}
    </>
  );
};

export default Header;
