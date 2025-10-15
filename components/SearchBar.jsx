"use client";
export function SearchBar() {
  return (
    <form role="search" aria-label="Site" className="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="q" className="sr-only">Search products</label>
      <input id="q" name="q" type="search" placeholder="Search" autoComplete="off" />
      <button type="submit" aria-label="Search">Go</button>
      <style jsx>{`
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
      `}</style>
    </form>
  );
}
