import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function CountryDetail() {

  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);

  useEffect(() => {

    async function fetchCountry() {

      const res = await fetch(
        `https://restcountries.com/v3.1/alpha/${code}`
      );

      const data = await res.json();

      setCountry(data[0]);
    }

    fetchCountry();

  }, [code]);

  if (!country) return <p>Loading...</p>;

  const nativeName =
    Object.values(country.name.nativeName || {})[0]?.common || "N/A";

  const currencies =
    Object.values(country.currencies || {})
      .map((c) => c.name)
      .join(", ") || "N/A";

  const languages =
    Object.values(country.languages || {}).join(", ") || "N/A";

  return (

    <main className="detail-container">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        Home
      </button>


      <section className="country-detail">

        <div className="flag-wrapper">

          <img
            src={country.flags.svg}
            alt={country.flags.alt}
          />

        </div>


        <aside className="country-info">

          <h2>{country.name.common}</h2>


          <section className="info-columns">

            <ul className="info-left">

              <li>
                <strong>Native Name:</strong> {nativeName}
              </li>

              <li>
                <strong>Population:</strong> {country.population.toLocaleString()}
              </li>

              <li>
                <strong>Region:</strong> {country.region}
              </li>

              <li>
                <strong>Sub Region:</strong> {country.subregion || "N/A"}
              </li>

              <li>
                <strong>Capital:</strong> {country.capital?.[0] || "N/A"}
              </li>

            </ul>


            <ul className="info-right">

              <li>
                <strong>Top Level Domain:</strong> {country.tld?.join(", ")}
              </li>

              <li>
                <strong>Currencies:</strong> {currencies}
              </li>

              <li>
                <strong>Languages:</strong> {languages}
              </li>

            </ul>

          </section>


          <div className="borders">

            <strong>Border Countries:</strong>

            <div id="border-list">

              {country.borders?.length ? (

                country.borders.map((border) => (

                  <button
                    key={border}
                    onClick={() => navigate(`/country/${border}`)}
                  >
                    {border}
                  </button>

                ))

              ) : (

                <span> None </span>

              )}

            </div>

          </div>

        </aside>

      </section>

    </main>

  );
}