import { SearchBar } from './SearchBar';

export function NavBar() {
  return (
    <header className="nav" role="banner">
      <div className="container nav-inner">
        <a className="brand" href="#" aria-label="Aurora home">Aurora</a>

        <nav aria-label="Primary" className="nav-links">
          <a href="#products">New Arrivals</a>
          <a href="#products">Bestsellers</a>
          <a href="#products">Accessories</a>
          <a href="#products">Sale</a>
        </nav>

        <div className="nav-actions">
          <SearchBar />
          <a className="cta" href="#products">Shop</a>
        </div>
      </div>
    </header>
  );
}
