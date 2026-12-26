import { useState } from "react";

const categories = [
  { id: 1, name: "Cleaning", info: "Full home, kitchen, bathroom, sofa and carpet cleaning" },
  { id: 2, name: "AC Services", info: "AC servicing, gas refill, installation and repair" },
  { id: 3, name: "Female Salon", info: "Home salon, facial, waxing, manicure and pedicure" },
  { id: 4, name: "Pest Control", info: "Cockroach, ant, termite and bed bug treatment" },
  { id: 5, name: "Painting Services", info: "Interior, exterior and room painting work" },
  { id: 6, name: "Plumbing", info: "Tap repair, blockage, pipe leak and fittings" },
  { id: 7, name: "Carpentry", info: "Doors, locks, furniture assembly and fixtures" },
  { id: 8, name: "Electrical", info: "Fan, switchboard, wiring and repair work" },
  { id: 9, name: "Decoration & Events", info: "Birthday, anniversary and room balloon setup" },
  { id: 10, name: "Sanitization", info: "Home and office disinfection and sanitization" },
];

const services = [
  { id: 101, categoryId: 1, title: "Full Home Deep Cleaning", duration: "4 hrs", price: 399 },
  { id: 102, categoryId: 1, title: "Bathroom Deep Cleaning", duration: "45 mins", price: 399 },
  { id: 103, categoryId: 1, title: "Kitchen Deep Cleaning", duration: "90 mins", price: 399 },
  { id: 104, categoryId: 1, title: "Sofa Shampooing & Deep Clean", duration: "60 mins", price: 399 },
  { id: 105, categoryId: 1, title: "Carpet Deep Cleaning", duration: "60 mins", price: 399 },
  { id: 106, categoryId: 1, title: "Mattress Deep Cleaning", duration: "45 mins", price: 399 },
  { id: 107, categoryId: 1, title: "Chair Cleaning (Set of 4)", duration: "40 mins", price: 399 },
  { id: 108, categoryId: 1, title: "Water Tank Cleaning", duration: "60 mins", price: 399 },
  { id: 109, categoryId: 1, title: "Window & Glass Cleaning", duration: "45 mins", price: 399 },
  { id: 110, categoryId: 1, title: "Office & Commercial Cleaning", duration: "3 hrs", price: 399 },

  { id: 201, categoryId: 2, title: "Power Jet AC Service", duration: "60 mins", price: 399 },
  { id: 202, categoryId: 2, title: "AC Gas Refill & Leak Check", duration: "75 mins", price: 399 },
  { id: 203, categoryId: 2, title: "AC Installation", duration: "90 mins", price: 399 },
  { id: 204, categoryId: 2, title: "AC Uninstallation", duration: "45 mins", price: 399 },

  { id: 301, categoryId: 3, title: "Female Home Salon Combo", duration: "90 mins", price: 399 },
  { id: 302, categoryId: 3, title: "Full Arms & Legs Waxing", duration: "45 mins", price: 399 },
  { id: 303, categoryId: 3, title: "Face Clean-up", duration: "40 mins", price: 399 },
  { id: 304, categoryId: 3, title: "Glow Facial", duration: "60 mins", price: 399 },
  { id: 305, categoryId: 3, title: "Hair Spa & Styling", duration: "60 mins", price: 399 },
  { id: 306, categoryId: 3, title: "Manicure & Pedicure", duration: "60 mins", price: 399 },

  { id: 401, categoryId: 4, title: "Cockroach & Ant Control", duration: "45 mins", price: 399 },
  { id: 402, categoryId: 4, title: "Termite Treatment", duration: "2 hrs", price: 399 },
  { id: 403, categoryId: 4, title: "Bed Bug Control", duration: "90 mins", price: 399 },

  { id: 501, categoryId: 5, title: "1 Room Wall Painting", duration: "1 day", price: 399 },
  { id: 502, categoryId: 5, title: "Full Home Interior Painting", duration: "3 days", price: 399 },
  { id: 503, categoryId: 5, title: "Waterproofing & Wall Putty", duration: "1 day", price: 399 },

  { id: 601, categoryId: 6, title: "Tap & Mixer Repair", duration: "30 mins", price: 399 },
  { id: 602, categoryId: 6, title: "Drain & Sink Blockage Removal", duration: "45 mins", price: 399 },
  { id: 603, categoryId: 6, title: "Pipe Leak & Bathroom Fittings", duration: "60 mins", price: 399 },

  { id: 701, categoryId: 7, title: "Door, Lock & Window Repair", duration: "45 mins", price: 399 },
  { id: 702, categoryId: 7, title: "TV, Curtain & Wall Fixtures", duration: "45 mins", price: 399 },
  { id: 703, categoryId: 7, title: "Bed & Furniture Assembly", duration: "90 mins", price: 399 },

  { id: 801, categoryId: 8, title: "Ceiling Fan Installation", duration: "40 mins", price: 399 },
  { id: 802, categoryId: 8, title: "Switchboard & Socket Repair", duration: "30 mins", price: 399 },
  { id: 803, categoryId: 8, title: "House Wiring & MCB Check", duration: "60 mins", price: 399 },

  { id: 901, categoryId: 9, title: "Simple Balloon Setup", duration: "60 mins", price: 399 },
  { id: 902, categoryId: 9, title: "Birthday Theme Room Decor", duration: "90 mins", price: 399 },
  { id: 903, categoryId: 9, title: "Anniversary Room Decoration", duration: "90 mins", price: 399 },

  { id: 1001, categoryId: 10, title: "Home Disinfection & Sanitization", duration: "45 mins", price: 399 },
  { id: 1002, categoryId: 10, title: "Office & Shop Sanitization", duration: "90 mins", price: 399 },
];

function App() {
  const [city, setCity] = useState("Bengaluru");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredCategories = categories.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredServices = services.filter((srv) => {
    const matchCat = selectedCategory === "all" || srv.categoryId === selectedCategory;
    const matchSearch = srv.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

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

          <input
            type="text"
            className="search-box"
            placeholder="Search service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <h2 className="section-heading">Service Categories</h2>
        <div className="grid">
          {filteredCategories.length === 0 ? (
            <p>No categories found.</p>
          ) : (
            filteredCategories.map((item) => (
              <div
                key={item.id}
                className={`card ${selectedCategory === item.id ? "active-card" : ""}`}
                onClick={() => setSelectedCategory(item.id)}
              >
                <h3>{item.name}</h3>
                <p>{item.info}</p>
              </div>
            ))
          )}
        </div>

        <div className="section-row">
          <h2>Services</h2>
          <button className="show-all-btn" onClick={() => setSelectedCategory("all")}>
            Show All
          </button>
        </div>

        <div className="grid">
          {filteredServices.length === 0 ? (
            <p>No services found.</p>
          ) : (
            filteredServices.map((srv) => (
              <div key={srv.id} className="card">
                <h3>{srv.title}</h3>
                <p>Time: {srv.duration}</p>
                <p className="price">Rs. {srv.price}</p>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;