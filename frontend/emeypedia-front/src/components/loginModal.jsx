import React, { useState, useContext } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { AuthContext } from "../context/authContext";

const LoginModal = ({ show, handleClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = { username, password };

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/usuarios/login/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (response.ok) {
        const result = await response.json();
        login(result.token, username);
        handleClose();
      } else {
        console.error("Error en login:", response.status);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered className="custom-login-modal">
      <Modal.Header closeButton className="justify-content-center border-0">
        <Modal.Title className="text-center w-100">Iniciar Sesión</Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-center">
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="formUsername">
            <Form.Label>Usuario</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingresa tu usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100 mb-3">
            Iniciar Sesión
          </Button>
        </Form>

        <p className="text-center mt-2">
          ¿No tienes cuenta? <br />
          <a href="#" className="register-link">REGÍSTRATE</a>
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default LoginModal;
