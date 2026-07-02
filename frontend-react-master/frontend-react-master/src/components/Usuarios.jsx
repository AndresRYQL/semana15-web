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

      <ul>
        {universities.map((uni, i) => (
          <li key={i}>
            <h3>{uni.name}</h3>
            <a href={uni.web_pages?.[0]} target="_blank" rel="noreferrer">
              Web
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}