import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
  return (
    <Link to={`/country/${country.cca3}`} style={{ textDecoration: "none", color: "inherit" }}>

      <article className="card">

        <img
          className="flag"
          src={country.flags.svg}
          alt={country.flags.alt}
        />

        <section className="flag-content">

          <h2>{country.name.common}</h2>

          <p>
            <strong>Population:</strong> {country.population.toLocaleString()}
          </p>

          <p>
            <strong>Region:</strong> {country.region}
          </p>

          <p>
            <strong>Capital:</strong> {country.capital?.[0] || "N/A"}
          </p>

        </section>

      </article>

    </Link>
  );
}