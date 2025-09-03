import { useContext } from "react";
import { Modal, Button } from "react-bootstrap";
import { AuthContext } from "../context/authContext";

const LogoutModal = ({ show, handleClose }) => {
  const { logout, user } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered className="custom-logout-modal">
      <Modal.Header closeButton className="justify-content-center border-0">
        <Modal.Title className="text-center w-100">Cerrar Sesión</Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-center">
        {user ? (
          <p className="fs-5">¿Seguro que deseas cerrar sesión, <strong>{user}</strong>?</p>
        ) : (
          <p className="fs-5">¿Seguro que deseas cerrar sesión?</p>
        )}
      </Modal.Body>

      <Modal.Footer className="justify-content-center border-0">
        <Button variant="secondary" onClick={handleClose} className="mx-2 px-4">
          Cancelar
        </Button>
        <Button variant="danger" onClick={handleLogout} className="mx-2 px-4">
          Cerrar Sesión
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LogoutModal;
