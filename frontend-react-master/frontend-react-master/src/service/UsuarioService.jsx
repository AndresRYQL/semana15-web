const BASE_URL = "/api/search";

export const getUniversitiesByCountry = async (country) => {
  const res = await fetch(`${BASE_URL}?country=${encodeURIComponent(country)}`);
  if (!res.ok) {
    throw new Error(`Error fetching universities: ${res.status}`);
  }
  const data = await res.json();
  return data;
};