import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Home({ addFavourite }) {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,cca3")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCountries(data);
        }
      });
  }, []);

  return (
    <div>
      <h2>Home Page</h2>

      <input
  type="text"
  placeholder="🔍 Search country..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    padding: "12px",
    margin: "20px",
    width: "60%",
    borderRadius: "8px",
    border: "1px solid #444",
  }}
/>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {countries
          .filter((country) =>
            country.name.common.toLowerCase().includes(search.toLowerCase())
          )
          .map((country) => (
            <div
              key={country.cca3}
              style={{
                border: "1px solid #444",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#1e1e1e",
              }}
            >
              <img src={country.flags?.png} width="100" />
              <p><strong>{country.name?.common}</strong></p>
              <p>Capital: {country.capital?.[0]}</p>

              <button onClick={() => addFavourite(country)}>
                ⭐ Add to Favourites
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

function Favourites({ favourites, removeFavourite }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Favourites Page</h2>

      {favourites.length === 0 ? (
        <p>No favourites added yet</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {favourites.map((country) => (
            <div
              key={country.cca3}
              style={{
                border: "1px solid #444",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#1e1e1e",
              }}
            >
              <img src={country.flags?.png} width="100" />
              <p><strong>{country.name?.common}</strong></p>

              <button
  onClick={() => {
    if (confirm("Remove from favourites?")) {
      removeFavourite(country);
    }
  }}
>
  ❌ Remove
</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function NotFound() {
  return <h2>404 Page</h2>;
}

function App() {
  const [favourites, setFavourites] = useState([]);

  // ✅ ADD HERE
  useEffect(() => {
    const saved = localStorage.getItem("favourites");
    if (saved) {
      setFavourites(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addFavourite = (country) => {
  setFavourites((prev) => {
    if (prev.some((c) => c.cca3 === country.cca3)) return prev;
    return [...prev, country];
  });
};

  const removeFavourite = (country) => {
    setFavourites(favourites.filter((c) => c.cca3 !== country.cca3));
  };

  return (
    <BrowserRouter>
     <div style={{ textAlign: "center" }}>
  <h1>🌍 CountryPeek</h1>
  <p style={{ color: "#ccc" }}>
    ⭐ {favourites.length} Favourite Countries
  </p>
</div>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/favourites">Favourites</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home addFavourite={addFavourite} />} />
        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              removeFavourite={removeFavourite}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;