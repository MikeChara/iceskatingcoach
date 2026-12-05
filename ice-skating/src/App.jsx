import React, { useState, lazy, Suspense, useEffect } from "react";
import "./App.css";
import LazyLoadSection from "./Components/LazyLoadSection";
import Gallery from "./PageComponents/Gallery";
import Bookings from "./PageComponents/Bookings";
import SEO from "./Components/SEO";
import Chantelle from "./Media/chantelle-ice-skating-lessons.jpg";
import About from "./PageComponents/About";
import FAQ from "./PageComponents/FAQ";

// lazy-loaded page bits
const Coaching = lazy(() => import("./PageComponents/Coaching"));
const New = lazy(() => import("./PageComponents/New"));
//const About = lazy(() => import("./PageComponents/About"));

const IMAGE_ARRAY = importAllImages(
  import.meta.glob("./Media/*.{png,jpg,jpeg,svg}", {
    eager: true,
    import: "default",
  }),
);

function importAllImages(images) {
  return Object.entries(images).map(([filePath, src]) => {
    const alt = filePath
      .replace("./Media/", "")
      .replace(/\.[^/.]+$/, "")
      .replace(/-/g, " ");
    return { src, alt };
  });
}

const App = () => {
  const [MobileNavOpen, SetMobileNavOpen] = useState(false);
  const [Scrolled, SetScrolled] = useState(false);
  const [CurrentView, SetCurrentView] = useState("main");

  useEffect(() => {
    function handleScroll() {
      SetScrolled(window.scrollY > 0);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile nav whenever navigation occurs
  function navigateTo(View, SectionId = null) {
    SetCurrentView(View);
    if (MobileNavOpen) {
      SetMobileNavOpen(false);
    }
    if (SectionId) {
      setTimeout(() => scrollToSection(SectionId), 0);
    }
  }

  // Scroll to the appropriate position when switching views
  useEffect(() => {
    if (CurrentView === "gallery" || CurrentView === "bookingsPage") {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    }

    if (CurrentView === "FAQ") {
      const hero = document.getElementById("hero");
      const header = document.querySelector(".header");

      if (hero) {
        const headerHeight = header?.offsetHeight ?? 0;

        window.scrollTo({
          top: hero.offsetTop + hero.offsetHeight - headerHeight,
          behavior: "smooth",
        });
      }
    }
  }, [CurrentView]);
  function toggleMobileNav() {
    SetMobileNavOpen((prev) => !prev);
  }

  function scrollToSection(Id) {
    const target = document.getElementById(Id);
    if (!target) return;
    const headerHeight = document.querySelector(".header").offsetHeight;
    const y =
      target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <>
      <SEO currentView={CurrentView} />
      <div className="app-container">
        <header className={`header ${Scrolled ? "scrolled" : ""}`}>
          <div className="logo">Ice Skating Lessons with Chantelle A'Court</div>
          <nav className="nav-container">
            <div className={`nav-buttons ${MobileNavOpen ? "open" : ""}`}>
              <button onClick={() => navigateTo("main", "hero")}>Home</button>
              <button onClick={() => navigateTo("main", "about")}>About</button>
              <button onClick={() => navigateTo("main", "new")}>New</button>
              <button onClick={() => navigateTo("main", "coaching")}>
                Coaching
              </button>
              <button onClick={() => navigateTo("bookingsPage")}>
                Bookings
              </button>
              <button onClick={() => navigateTo("FAQ")}>FAQ</button>
              <button onClick={() => navigateTo("gallery")}>Gallery</button>
            </div>
            {/* This random number is the unicode value for a burger-menu icon. Stop deleting it, it's not a typo. */}
            <button className="burger-menu" onClick={toggleMobileNav}>
              &#9776;
            </button>
          </nav>
        </header>

        <main className="main-content">
          <section id="hero" className="hero-section">
            <img
              src={Chantelle}
              alt="Chantelle Ice Skating Lessons"
              className="visually-hidden"
              aria-hidden="false"
              fetchpriority="high"
            />
            <div className="hero-overlay">
              <h1>Ice Skating Lessons in Slough</h1>
              <p>
                Private skating coach for beginners, children and adults at Slough
                Ice Arena
              </p>
              <button onClick={() => navigateTo("main", "about")}>
                Learn ice skating
              </button>
            </div>
          </section>

          <Suspense fallback={<div className="lazy-loading">Loading...</div>}>
            {CurrentView === "main" && (
              <>
                <section
                  id="about"
                  className="section-container"
                  title="Ice skating lessons in Slough"
                >
                  <About />
                </section>

                <LazyLoadSection
                  id="new"
                  className="section-container"
                  title="New to the ice rink? No problem"
                >
                  <New />
                </LazyLoadSection>
                <LazyLoadSection id="coaching" className="section-container">
                  <Coaching OnNavigate={SetCurrentView} />
                </LazyLoadSection>
              </>
            )}

            {CurrentView === "gallery" && (
              <div className="gallery-page">
                <h1 className="gallery-title">Gallery</h1>
                <Gallery Images={IMAGE_ARRAY} Interval={5000} />
              </div>
            )}
            {CurrentView === "FAQ" && (
              <div className="FAQ-page">
                <h1 className="FAQ-title">FAQ</h1>
                <FAQ />
              </div>
            )}

            {CurrentView === "bookingsPage" && (
              <div className="section-container">
                <h2 className="section-header">
                  Slough Ice Rink Ice Skating Lessons
                </h2>
                <Bookings />
              </div>
            )}
          </Suspense>
        </main>
      </div>
    </>
  );
};

export default App;
