import { useState, useContext } from "react";
import logotipo from "/assets/logotipo.png";
import LoginModal from "./loginModal";
import LogoutModal from "./logoutModal";
import { AuthContext } from "../context/authContext";

const MyNavbar = () => {
  const [showLogin, setShowLogin, ] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const { isAuthenticated, user, logout } = useContext(AuthContext);

  const handleShow = () => setShowLogin(true);
  const handleClose = () => setShowLogin(false);

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{ background: "linear-gradient(90deg, #1f1c2c, #77709b)" }}
      >
        <div className="container px-5 d-flex align-items-center">
          <a className="navbar-brand d-flex align-items-center" href="/inicio">
            <img
              src={logotipo}
              alt="Logo"
              width="40"
              height="40"
              className="me-2"
            />
            EMEYPEDIA
          </a>

          <div
            className="collapse navbar-collapse d-flex justify-content-between align-items-center"
            id="navbarSupportedContent"
          >
            <form
              className="d-flex mx-auto"
              role="search"
              action="#"
              method="get"
              style={{ maxWidth: "400px", width: "100%" }}
            >
              <input
                className="form-control me-2"
                type="search"
                placeholder="Buscar artículos..."
                name="q"
                aria-label="Buscar"
              />
              <button className="btn btn-outline-light" type="submit">
                Buscar
              </button>
            </form>

            <ul className="navbar-nav mb-2 mb-lg-0 d-flex align-items-center">
              {isAuthenticated ? (
                <>
                  <li className="nav-item">
                    <a className="nav-link" href="/dashboard">
                      Dashboard
                    </a>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link btn btn-link text-light"
                      onClick={() => setShowLogout(true)}
                    >
                      Cerrar sesión
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <a className="nav-link" href="/random">
                      Inicio
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleShow();
                      }}
                    >
                      Inicia sesión
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Modal */}
      <LoginModal show={showLogin} handleClose={handleClose} />
      <LogoutModal show={showLogout} handleClose={() => setShowLogout(false)}/>
    </>
  );
};

export default MyNavbar;
