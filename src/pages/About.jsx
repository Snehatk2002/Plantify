import ContactForm from "../components/ContactForm";
import "../css/About.css";

function About() {

  return (

    <div>

      {/* 🌿 HERO */}
      <div className="about-hero text-center text-white d-flex align-items-center">

        <div className="container px-3">

          <h1 className="fw-bold display-5">
            🌿 About Plantify
          </h1>

          <p className="lead">
            Grow Your Green Life 🌱
          </p>

        </div>

      </div>

      {/* 🌿 STORY */}
      <div className="container py-5">

        <div className="row align-items-center g-4">

          <div className="col-12 col-lg-6">

            <img
              src="https://img.freepik.com/premium-photo/woman-gardener-potting-new-plant-repotting-pot-house-plant-plants-care-concept_627378-4337.jpg"
              className="img-fluid rounded shadow w-100"
              alt="plants"
            />

          </div>

          <div className="col-12 col-lg-6">

            <h2 className="fw-bold">
              Our Story
            </h2>

            <p>
              Plantify was created with a simple mission — to bring nature closer to people.
              We provide high-quality indoor, outdoor, and medicinal plants to make your
              home greener and healthier.
            </p>

            <p>
              From beginners to plant lovers, we help everyone grow their green journey
              with easy care tips and beautiful plants.
            </p>

            <div className="row text-center mt-4 g-3">

              <div className="col-4">
                <h4>500+</h4>
                <p>Plants Sold</p>
              </div>

              <div className="col-4">
                <h4>300+</h4>
                <p>Happy Customers</p>
              </div>

              <div className="col-4">
                <h4>3+</h4>
                <p>Years Experience</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* 🌿 MISSION & VISION */}
      <div className="container py-5">

        <div className="row g-4">

          <div className="col-12 col-md-6">

            <div className="card p-4 shadow h-100">

              <h3>🎯 Our Mission</h3>

              <p>
                To promote green living by making plants accessible to everyone
                and encouraging eco-friendly lifestyles.
              </p>

            </div>

          </div>

          <div className="col-12 col-md-6">

            <div className="card p-4 shadow h-100">

              <h3>👁 Our Vision</h3>

              <p>
                To become India's leading online plant store and build a greener future.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* 🌿 VALUES */}
      <div className="container py-5 text-center">

        <h2 className="fw-bold">
          Our Values
        </h2>

        <div className="row g-4 mt-3">

          <div className="col-12 col-md-6 col-lg-4">

            <div className="card p-4 shadow h-100">

              <h4>🌱 Sustainability</h4>

              <p>
                We promote eco-friendly and green living.
              </p>

            </div>

          </div>

          <div className="col-12 col-md-6 col-lg-4">

            <div className="card p-4 shadow h-100">

              <h4>💚 Care</h4>

              <p>
                We provide guidance for healthy plant growth.
              </p>

            </div>

          </div>

          <div className="col-12 col-md-6 col-lg-4">

            <div className="card p-4 shadow h-100">

              <h4>🌍 Community</h4>

              <p>
                Connecting plant lovers together.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* 🌿 TEAM */}
      <div className="container py-5 text-center">

        <h2 className="fw-bold">
          Meet Our Team
        </h2>

        <div className="row g-4 mt-3">

          <div className="col-12 col-sm-6 col-lg-3">

            <div className="card p-3 shadow h-100">

              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                className="img-fluid rounded"
              />

              <h5 className="mt-3">
                Sneha TK
              </h5>

              <p>Founder</p>

            </div>

          </div>

          <div className="col-12 col-sm-6 col-lg-3">

            <div className="card p-3 shadow h-100">

              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="img-fluid rounded"
              />

              <h5 className="mt-3">
                Vishnu
              </h5>

              <p>Plant Expert</p>

            </div>

          </div>

          <div className="col-12 col-sm-6 col-lg-3">

            <div className="card p-3 shadow h-100">

              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                className="img-fluid rounded"
              />

              <h5 className="mt-3">
                Smitha
              </h5>

              <p>Care Specialist</p>

            </div>

          </div>

          <div className="col-12 col-sm-6 col-lg-3">

            <div className="card p-3 shadow h-100">

              <img
                src="https://randomuser.me/api/portraits/men/75.jpg"
                className="img-fluid rounded"
              />

              <h5 className="mt-3">
                Midhun
              </h5>

              <p>Support</p>

            </div>

          </div>

        </div>

      </div>

      {/* 🌿 CONTACT */}
      <div className="container py-5">

        <h2 className="text-center fw-bold">
          Contact Us
        </h2>

        <div className="row mt-4 g-4">

          {/* LEFT SIDE */}
          <div className="col-12 col-md-5">

            <div className="card p-4 shadow h-100">

              <p>📍 Kochi, Kerala</p>

              <p>📞 +91 6282011259</p>

              <p>📧 plantify@gmail.com</p>

            </div>

          </div>

          {/* FORM */}
          <div className="col-12 col-md-7">

            <ContactForm />

          </div>

        </div>

      </div>

      {/* 🌿 FOOTER */}
      <footer className="bg-dark text-white text-center py-4 mt-5">

        <div className="container">

          <h5 className="mb-2">
            🌿 Plantify
          </h5>

          <p className="mb-1">
            📧 plantify@gmail.com
          </p>

          <p className="mb-1">
            📞 6282011259
          </p>

          <small className="text-muted">

            © {new Date().getFullYear()} Plantify.
            All rights reserved.

          </small>

        </div>

      </footer>

    </div>

  );
}

export default About;