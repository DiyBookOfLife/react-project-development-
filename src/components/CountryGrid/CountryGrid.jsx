import CountryCard from "../CountryCard/CountryCard";

export default function CountryGrid({ countries }) {
  return (
    <section className="country-grid">
      {countries.map((country) => (
        <CountryCard
          key={country.cca3}
          country={country}
        />
      ))}
    </section>
  );
}