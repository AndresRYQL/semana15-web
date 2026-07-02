import { useEffect, useState } from "react";
import { getUniversitiesByCountry } from "../service/UsuarioService.jsx";

export default function UniversityList() {
  const [universities, setUniversities] = useState([]);

  useEffect(() => {
    getUniversitiesByCountry("Peru")
      .then(setUniversities)
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Universidades de Peru</h2>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Sitio web</th>
            </tr>
          </thead>
          <tbody>
            {universities.map((uni, i) => (
              <tr key={i}>
                <td>{uni.name}</td>
                <td>
                  <a href={uni.web_pages?.[0]} target="_blank" rel="noreferrer">
                    Web
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  );
}