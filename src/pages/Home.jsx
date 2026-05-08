import { useNavigate } from "react-router-dom";
import "../css/Home.css";

function Home() {

  const navigate = useNavigate();

  const categories = [
    {
      name: "Indoor",
      img: "https://tse1.mm.bing.net/th/id/OIP.B-USGHXPZrdkGp_7HYh2YwHaEK"
    },
    {
      name: "Outdoor",
      img: "https://tse1.mm.bing.net/th/id/OIP.Nf64_-yljXG4aTAtt0tZ6wHaEo"
    },
    {
      name: "Flowering",
      img: "https://tse1.mm.bing.net/th/id/OIP.zCPlrA3WhI7Pc6R83uTPnQHaE8"
    },
    {
      name: "Medicinal",
      img: "https://tse1.mm.bing.net/th/id/OIP.odGfRCE_ieSOah-otJs2FwHaHa"
    }
  ];

  return (

    <div>

      {/* 🌿 HERO */}
      <section
        style={{
          backgroundImage:
            "url('https://images2.alphacoders.com/135/thumb-1920-1353371.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
        }}
      >

        <div className="hero-overlay text-center px-3">

          <h1 className="display-4 fw-bold">
            🌿 Plantify
          </h1>

          <p className="lead">
            Grow Your Green Life
          </p>

          <button
            className="btn btn-plant mt-2"
            onClick={() => navigate("/plants")}
          >
            Shop Now
          </button>

        </div>

      </section>

      {/* 🪴 CATEGORY */}
      <section className="container py-5 bg-white rounded mt-4">

        <h2 className="text-center section-title mb-4">
          Plant Categories
        </h2>

        <div className="row g-4">

          {categories.map((cat, index) => (

            <div
              className="col-12 col-sm-6 col-lg-3"
              key={index}
            >

              <div className="card text-center h-100">

                <img
                  src={cat.img}
                  className="card-img-top"
                  alt={cat.name}
                  style={{
                    height: "200px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body d-flex flex-column justify-content-between">

                  <h5>{cat.name}</h5>

                  <button
                    className="btn btn-plant mt-2"
                    onClick={() => navigate("/plants")}
                  >
                    Explore
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* 🌟 FEATURES */}
      <section className="features-section py-5">

        <div className="container">

          <h2 className="text-center section-title mb-5">
            Why Choose Us?
          </h2>

          <div className="row g-4 text-center">

            {[
              {
                icon: "🌱",
                title: "Wide Variety",
                text: "Indoor & Outdoor plants"
              },
              {
                icon: "🛒",
                title: "Easy Shopping",
                text: "Quick add to cart"
              },
              {
                icon: "⭐",
                title: "Customer Reviews",
                text: "Trusted feedback"
              },
              {
                icon: "🌿",
                title: "Care Guidance",
                text: "Plant maintenance tips"
              }
            ].map((item, i) => (

              <div
                className="col-12 col-sm-6 col-lg-3"
                key={i}
              >

                <div className="feature-box p-4 h-100">

                  <div className="icon">
                    {item.icon}
                  </div>

                  <h5>{item.title}</h5>

                  <p>{item.text}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* 🌿 CARE */}
      <section className="care-section py-5">

        <div className="container">

          <div className="row align-items-center g-4">

            <div className="col-12 col-md-6">

              <img
                src="https://www.ambius.com/dam/jcr:ab2888d6-e540-4dab-9b93-62ed82fbe05a/1200-image-banner-stock-a-beautiful-young-asian-woman-taking-care-and-1335350065.webp"
                className="img-fluid rounded shadow w-100"
                alt="Plant Care"
              />

            </div>

            <div className="col-12 col-md-6">

              <div className="care-content p-4 text-center text-md-start">

                <h2 className="section-title">
                  🌿 Plant Care Tips
                </h2>

                <p>
                  Learn watering, sunlight, and maintenance tips
                  to keep your plants healthy.
                </p>

                <button
                  className="btn btn-plant"
                  onClick={() => navigate("/plantcare")}
                >
                  Learn More
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* 🌿 FOOTER */}
      <footer className="text-center p-4">

        <h5>🌿 Plantify</h5>

        <p>Grow Green, Live Better</p>

        <p>© 2026 Plantify</p>

      </footer>

    </div>

  );
}

export default Home;