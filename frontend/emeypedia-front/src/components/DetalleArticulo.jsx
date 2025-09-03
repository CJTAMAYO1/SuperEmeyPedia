import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import LoginModal from "./loginModal.jsx";
import { AuthContext } from "../context/authContext";
import styled from "styled-components";

/* ----- ESTILOS ----- */
const Parent = styled.div`
  display: grid;
  grid-template-columns: 2fr 6fr 2fr;
  gap: 20px;
  width: 100%;
  margin: 0;
  padding: 40px 60px;
  box-sizing: border-box;
  background-color: white;
  color: black;
`;

const Div3 = styled.div`
  background-color: #f8f8f8;
  padding: 20px;
  border-radius: 10px;
  position: sticky;
  top: 20px;
  height: fit-content;
`;

const Div5 = styled.div`
  background-color: #f8f8f8;
  padding: 20px;
  border-radius: 10px;

  h1, h3 {
    color: #111;
  }

  p {
    line-height: 1.6;
  }

  video,
  img {
    width: 100%;
    border-radius: 8px;
    margin-top: 10px;
  }
`;

const Div6 = styled.div`
  background-color: #f8f8f8;
  padding: 20px;
  border-radius: 10px;
  position: sticky;
  top: 20px;
  height: fit-content;
`;

const Toc = styled.ul`
  list-style: none;
  padding-left: 0;

  li {
    margin-bottom: 10px;
  }

  a {
    color: #007bff;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Comentarios = styled.div`
  background-color: #ffffffcc;
  padding: 15px;
  border-radius: 8px;

  textarea {
    width: 100%;
    height: 100px;
    margin-bottom: 10px;
    padding: 8px;
    resize: none;
  }

  button {
    background-color: #00cccc;
    color: black;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
    border-radius: 5px;
  }
`;


const DetalleArticulo = () => {
  const { id } = useParams();
  const { isAuthenticated } = useContext(AuthContext);

  const [articulo, setArticulo] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);

  const handleShowLogin = () => setShowLogin(true);
  const handleCloseLogin = () => setShowLogin(false);

  useEffect(() => {
    const fetchArticulo = async () => {
      try {
        const resArt = await fetch(`http://127.0.0.1:8000/api/articulos/articulos/${id}/`);
        const dataArt = await resArt.json();
        setArticulo(dataArt);

        const resCom = await fetch("http://127.0.0.1:8000/api/comentarios/comentarios/");
        const dataCom = await resCom.json();
        setComentarios(dataCom.filter(c => c.articulo === dataArt.id));
      } catch (err) {
        console.error("Error al cargar artículo o comentarios:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticulo();
  }, [id]);

  if (loading) return <p className="text-black px-3">Cargando...</p>;
  if (!articulo) return <p className="text-black px-3">Artículo no encontrado</p>;

  return (
    <>
      <main className="container-fluid px-0 mx-0">
        <Parent>
          {/* Tabla de contenidos */}
          <Div3>
            <h5><strong>Tabla de contenidos</strong></h5>
            <Toc>
              {articulo.subcategoria && articulo.contenido_texto && <li><a href="#sec1">1.- {articulo.subcategoria}</a></li>}
              {articulo.subcategoria2 && articulo.contenido_texto2 && <li><a href="#sec2">2.- {articulo.subcategoria2}</a></li>}
              {articulo.subcategoria3 && articulo.gameplay && <li><a href="#sec3">3.- {articulo.subcategoria3}</a></li>}
              {articulo.subcategoria4 && articulo.contenido_texto4 && <li><a href="#sec4">4.- {articulo.subcategoria4}</a></li>}
              {articulo.subcategoria5 && articulo.imagenes && <li><a href="#sec5">5.- {articulo.subcategoria5}</a></li>}
            </Toc>
          </Div3>

          {/* Contenido del artículo */}
          <Div5>
            <h1>{articulo.titulo}</h1>
            <hr />
            {articulo.subcategoria && articulo.contenido_texto && (
              <>
                <h3 id="sec1">{articulo.subcategoria}</h3>
                <p>{articulo.contenido_texto}</p>
              </>
            )}
            {articulo.subcategoria2 && articulo.contenido_texto2 && (
              <>
                <h3 id="sec2">{articulo.subcategoria2}</h3>
                <p>{articulo.contenido_texto2}</p>
              </>
            )}
            {articulo.subcategoria3 && articulo.gameplay && (
              <>
                <h3 id="sec3">{articulo.subcategoria3}</h3>
                <video controls>
                  <source src={articulo.gameplay} type="video/mp4" />
                  Tu navegador no soporta el video.
                </video>
              </>
            )}
            {articulo.subcategoria4 && articulo.contenido_texto4 && (
              <>
                <h3 id="sec4">{articulo.subcategoria4}</h3>
                <p>{articulo.contenido_texto4}</p>
              </>
            )}
            {articulo.subcategoria5 && articulo.imagenes && (
              <>
                <h3 id="sec5">{articulo.subcategoria5}</h3>
                <img src={articulo.imagenes} alt={`Imagen relacionada con ${articulo.titulo}`} />
              </>
            )}
          </Div5>

          {/* Comentarios */}
          <Div6>
            <Comentarios>
              <h5>Comentarios</h5>
              {isAuthenticated ? (
                <form>
                  <textarea placeholder="Escribe un comentario..." />
                  <button type="submit">Comentar</button>
                </form>
              ) : (
                <p>
                  <a href="#" onClick={handleShowLogin}>Inicia sesión</a> para comentar.
                </p>
              )}

              <hr />

              {comentarios.length ? (
                comentarios.map((c) => (
                  <div key={c.id} style={{ marginBottom: "10px", borderBottom: "1px solid #ccc", paddingBottom: "5px" }}>
                    <strong>{c.usuario}</strong>
                    <p>{c.texto}</p>
                    <small>{new Date(c.fecha_creacion).toLocaleString()}</small>
                  </div>
                ))
              ) : (
                <p>No hay comentarios aún.</p>
              )}
            </Comentarios>
          </Div6>
        </Parent>
      </main>

      <LoginModal show={showLogin} handleClose={handleCloseLogin} />
    </>
  );
};

export default DetalleArticulo;
