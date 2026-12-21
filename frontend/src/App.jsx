import { useState } from "react";

const categories = [
  { id: 1, name: "Home Cleaning", info: "Kitchen, bathroom and sofa cleaning" },
  { id: 2, name: "AC Service", info: "AC servicing, gas refill and repair" },
  { id: 3, name: "Plumbing", info: "Tap repair, pipe leak and fittings" },
  { id: 4, name: "Electrical", info: "Fan, switchboard and wiring work" },
];

function App() {
  const [city, setCity] = useState("Bengaluru");

  return (
    <div>
      <header className="header">
        <div className="brand">Home Service Booking Platform</div>

        <select
          className="city-box"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="Bengaluru">Bengaluru</option>
          <option value="Hyderabad">Hyderabad</option>
        </select>
      </header>

      <main className="main">
        <div className="banner">
          <h1>Home Services in {city}</h1>
          <p>Book trusted professionals at your doorstep.</p>
        </div>

        <h2 className="section-heading">Service Categories</h2>
        <div className="grid">
          {categories.map((item) => (
            <div key={item.id} className="card">
              <h3>{item.name}</h3>
              <p>{item.info}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;