   import React from "react";
import "./ReviewSection.css";
import techBg from "../assets/imgs/course.png";
import aboutBg from "../../src/assets/imgs/jobs.webp";

const reviewImages = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/54.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
];

const ReviewSection = () => {
  return (
    <section className="review-section container-fluid">
      
      {/* HERO SECTION */}
      <div className="row">
        <div
          className="col-12 mb-4 hero-section"
          style={{
            backgroundImage: `url(${techBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            position: "relative",
            borderRadius: "12px",
          }}
        >
          <div className="overlay" />

          <div className="hero-content text-white">
            <h1 className="hero-text">We</h1>
            <h1 className="hero-text">Offer</h1>
            <h1 className="hero-text">Best</h1>
            <h1 className="hero-text">Services</h1>
          </div>
        </div>
      </div>

      {/* TEXT SECTION */}
      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center">
            <h2 className="fw-bold mb-3">
              Smart Tech Solutions for a Digital Future
            </h2>

            <p className="text-muted mx-auto content-text">
              We deliver innovative and scalable technology solutions designed
              to help businesses grow, adapt, and succeed in a fast-changing
              digital world.
            </p>
          </div>
        </div>
      </div>

      {/* IMAGE + TEXT */}
      <div className="container my-5">
        <div className="row align-items-center">
          
          <div className="col-12 col-md-6 order-2 order-md-1 text-center">
            <img
              src={aboutBg}
              alt="section visual"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 order-1 order-md-2 text-center text-md-start mb-4 mb-md-0">
            <h2 className="fw-bold mb-3">Discover Amazing Experiences</h2>

            <p className="text-muted">
              Explore a wide range of opportunities tailored just for you.
            </p>

            <button className="btn btn-dark mt-3">Get Started</button>
          </div>

        </div>
      </div>

      {/* SCROLL SECTION */}
      <div className="container my-5">
        <div className="row">
          <div className="col-12">
            <div className="scroll-container">
              <div className="scroll-track">

                {[...Array(6)].map((_, i) => (
                  <div className="customer-reviews-card" key={i}>
                    <div className="customer-reviews-title">
                      Customer Reviews
                    </div>

                    <div className="customer-reviews-sub">
                      Real stories from happy customers
                    </div>

                    <div className="d-flex gap-2 mt-3 flex-wrap">
                      {reviewImages.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt="review"
                          className="review-photo"
                        />
                      ))}
                    </div>

                    <div className="customer-reviews-note mt-2">
                      Click any photo to read the full review
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REVIEW CARDS */}
      <div className="container my-5">
        <div className="row">
          
          {[1, 2, 3].map((item) => (
            <div className="col-12 mb-4" key={item}>
              <div className="review-card">
                <h2>A trip down memory lane</h2>

                <p className="review-text">
                  yaar jab bhi main is peanut butter ko khata hoon na mujhe
                  bachpan ki yaad aati hai...
                </p>

                <div className="review-rating">
                  {"★".repeat(5)} <span>(5/5)</span>
                </div>

                <div className="review-author">
                  <strong>Chetana Modi</strong>
                  <div>25 Jan 2023 · Ahmedabad</div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default ReviewSection;