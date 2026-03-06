export default function Header() {

  function toggleDark() {
    document.body.classList.toggle("dark-mode");
  }

  return (
    <header className="header">

      <h1>Where in the world?</h1>

      <div
        className="dark-mode-wrapper"
        onClick={toggleDark}
      >
        <p>Dark Mode</p>
      </div>

    </header>
  );
}