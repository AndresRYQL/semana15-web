const BASE_URL = "https://universities.hipolabs.com/search";

export async function getUniversitiesByCountry(country = "Peru") {
  const res = await fetch(`${BASE_URL}?country=${country}`);

  if (!res.ok) throw new Error("Error fetching universities");

  return res.json();
}