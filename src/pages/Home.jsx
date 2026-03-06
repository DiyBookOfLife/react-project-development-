import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import RegionFilter from "../components/RegionFilter/RegionFilter";
import CountryGrid from "../components/CountryGrid/CountryGrid";
import Loader from "../components/Loader/Loader";
import ErrorState from "../components/ErrorState/ErrorState";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=flags,name,population,region,capital,borders,cca3"
        );

        if (!res.ok) throw new Error("API error");

        const data = await res.json();
        setCountries(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch countries");
        setLoading(false);
      }
    }

    fetchCountries();
  }, []);

  const filtered = countries
    .filter((c) =>
      c.name.common.toLowerCase().includes(search.toLowerCase())
    )
    .filter((c) =>
      region ? c.region.toLowerCase() === region : true
    );

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} />;

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />
      <RegionFilter region={region} setRegion={setRegion} />
      <CountryGrid countries={filtered} />
    </>
  );
}