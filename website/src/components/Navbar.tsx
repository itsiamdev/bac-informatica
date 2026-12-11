import InstallAppButton from "./InstallAppButton";

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="/">
        BAC Informatică
      </a>
      <nav className="site-nav" aria-label="Navigare principală">
        <a href="/">Acasă</a>
        <a href="/cuprins">Cuprins</a>
        <a href="/profiles">Profiluri</a>
        <a href="/mate-info">Mate-Info</a>
        <a href="/stiinte-ale-naturii">Științe ale naturii</a>
        <a href="/contribuie">Contribuie</a>
      </nav>
      <InstallAppButton />
    </header>
  );
}
