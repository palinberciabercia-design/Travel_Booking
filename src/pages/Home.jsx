
import React from "react";

function Home() {
  const destinations = [
    {
      name: "Paris",
      country: "France",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600",
    },
    {
      name: "Bali",
      country: "Indonesia",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600",
    },
    {
      name: "Tokyo",
      country: "Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600",
    },
    {
      name: "London",
      country: "England",
      image:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600",
    },
    {
      name: "Dubai",
      country: "UAE",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
    },
    {
      name: "Maldives",
      country: "Maldives",
      image:
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>TravelGo ✈️</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#packages">Packages</a>
          <a href="#about">About</a>
          <button>Login</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Explore The World With Us</h1>

          <p>
            Discover amazing places and create
            unforgettable travel memories.
          </p>

          <button className="explore-btn">
            Explore Now
          </button>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="destinations" id="destinations">
        <h2>Popular Destinations</h2>

        <p>Discover beautiful places around the world.</p>

        <div className="destination-grid">
          {destinations.map((place) => (
            <div
              className="destination-card"
              key={place.name}
            >
              <img
                src={place.image}
                alt={place.name}
              />

              <div className="destination-info">
                <h3>{place.name}</h3>
                <p>{place.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages" id="packages">
        <h2>Featured Travel Packages</h2>

        <p>Find your next dream holiday.</p>

        <h3>More exciting packages coming soon!</h3>
      </section>

      {/* Footer */}
      <footer id="about">
        <h2>TravelGo ✈️</h2>

        <p>Your journey begins here.</p>

        <p>© 2026 TravelGo. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
