import React, { useEffect, useState } from "react";
import { listarUsuarios, crearUsuario, eliminarUsuario } from "../service/UsuarioService";


function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    listarUsuarios()
      .then(res => setUsuarios(res.data))
      .catch(err => console.error("Error:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await crearUsuario({ nombre, email });
      setUsuarios([...usuarios, res.data]); // agrega el nuevo usuario a la lista
      setNombre("");
      setEmail("");
    } catch (err) {
      console.error("Error al crear usuario:", err);
    }
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <a className="navbar-brand " href="#">
          Lista de Usuarios
        </a>
      </nav>
      <table class="border" border="1" style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th class="border">Nombre</th>
            <th class="border">Email</th>
            <th class="border" style={{ width: "80px", padding: "4px" }}>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td class="border">{u.nombre}</td>
              <td class="border">{u.email}</td>
              <td><button class="btn btn-danger"
                  style={{ width: "80px", padding: "4px" }}
                  onClick={() => {
                      eliminarUsuario(u.id)
                      .then(() => setUsuarios(prev => prev.filter(us => us.id !== u.id)))
                      .catch(err => console.error("Error al eliminar:", err));
                  }}
                >
                  Eliminar
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
          <div class="d-flex justify-content-center align-items-center" >
            <div class="card" style={{ width: "18rem", margin: "20px" }}>
              <div class="card-body">
                <h5 class="card-title text-center">Crear Usuario</h5>
                 <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="disabledTextInput" className="form-label">Usuario</label>
                      <input
                        type="text"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        placeholder="Usuario"
                        id="disabledTextInput"
                        className="form-control"
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="disabledTextInput" className="form-label">Correo</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Email"
                        id="disabledTextInput"
                        className="form-control"
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
              </div>
            </div>
          </div>
    </div>
  );
}

export default Usuarios;
