import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import Modal from "../Modal/Modal";
import LoginForm from "../LoginForm/LoginForm";
import RegisterForm from "../RegisterForm/RegisterForm";

import { useAuth } from "../../hooks/useAuth";

import styles from "./Header.module.css";

type ModalType = "login" | "register" | null;

const Header = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const { user, logout, loading } = useAuth();

  const closeModal = () => setActiveModal(null);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <>
      <header
        className={`${styles.header} ${
          isHome ? styles.homeHeader : styles.innerHeader
        }`}
      >
        <div className={styles.container}>
          <NavLink to="/" className={styles.logo}>
            Nanny.Services
          </NavLink>

          <div className={styles.block}>
            <nav className={styles.navigation}>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.activeLink : ""}`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/nannies"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.activeLink : ""}`
                }
              >
                Nannies
              </NavLink>

              {user && (
                <NavLink
                  to="/favorites"
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.activeLink : ""}`
                  }
                >
                  Favorites
                </NavLink>
              )}
            </nav>

            <div className={styles.auth}>
              {!loading && (
                <>
                  {user ? (
                    <>
                      <div className={styles.userInfo}>
                        <div className={styles.userIcon}>
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="#103931"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <use href="/symbol-defs.svg#icon-mdi_user" />
                          </svg>
                        </div>
                        <span className={styles.userName}>
                          {user.displayName ||
                            user.email?.split("@")[0] ||
                            "User"}
                        </span>
                      </div>

                      <button
                        type="button"
                        className={styles.loginButton}
                        onClick={handleLogout}
                      >
                        Log Out
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className={styles.loginButton}
                        onClick={() => setActiveModal("login")}
                      >
                        Log In
                      </button>

                      <button
                        type="button"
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
          <LoginForm
            onSuccess={() => {
              closeModal();
              navigate("/nannies");
            }}
          />
        </Modal>
      )}

      {activeModal === "register" && (
        <Modal key="register-modal" onClose={closeModal}>
          <RegisterForm
            key={activeModal}
            onSuccess={() => {
              closeModal();
              navigate("/nannies");
            }}
          />
        </Modal>
      )}
    </>
  );
};

export default Header;
