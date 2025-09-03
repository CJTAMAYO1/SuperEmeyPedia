import React, { useState, useContext } from 'react';
import LoginModal from './loginModal.jsx';
import LogoutModal from './logoutModal.jsx';
import { AuthContext } from '../context/authContext'; // ajusta la ruta a donde tengas el contexto

const Footer = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const { isAuthenticated } = useContext(AuthContext);

  const handleShow = () => setShowLogin(true);
  const handleClose = () => setShowLogin(false);

  const handleTusArticulosClick = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      handleShow();
    } else {
      console.log("✅ Usuario autenticado, no se abre el modal");
    }
  };

  return (
    <>
      <footer className="text-white py-5 mt-auto emey-footer">
        <div className="container">
          <div className="row">
            {/* Columna izquierda */}
            <div className="col-md-4 d-flex align-items-center mb-3 mb-md-0">
              <img src="/assets/logotipo.png" alt="Logo" width="40" height="40" className="me-2" />
              <span className="fs-5 fw-bold">EMEYPEDIA</span>
            </div>
            {/* Columna centro */}
            <div className="col-md-4 mb-3 mb-md-0 text-center">
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">Contáctanos</a></li>
                <li><a href="#" className="text-white text-decoration-none">¿Quiénes somos?</a></li>
              </ul>
            </div>
            {/* Columna derecha */}
            <div className="col-md-4 text-md-end text-center">
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">Términos y Condiciones</a></li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                    onClick={handleTusArticulosClick}
                  >
                    Tus artículos
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* Línea inferior */}
          <div className="text-center mt-3">
            <span className="fw-light">© 2025 EMEYPEDIA. Todos los derechos reservados.</span>
          </div>
        </div>
      </footer>

      {/* Modal */}
      <LoginModal show={showLogin} handleClose={handleClose} />
    </>
  );
};

export default Footer;
