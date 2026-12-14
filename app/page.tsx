
"use client";

import { useState } from "react";
import Link from "next/link";
import "./style.css";

const languageActivities = [
  {
    title: "Anglais pour enfants",
    category: "ENGLISH FOR CHILDREN",
    description:
      "Un apprentissage de l'anglais adapté aux enfants, avec des méthodes simples, interactives et amusantes.",
    image: "/images/anglophonyscool.jpeg",
    link: "/formations/anglais-enfants",
  },
  {
    title: "English Center",
    category: "ENGLISH TRAINING",
    description:
      "Développez votre anglais pour mieux communiquer, étudier et saisir de nouvelles opportunités professionnelles.",
    image: "/images/aonglophonycente.jpeg",
    link: "/formations/english-center",
  },
  {
    title: "Langues nationales et culture",
    category: "NATIONAL LANGUAGES",
    description:
      "Découvrez les langues nationales, valorisez notre patrimoine culturel et facilitez la communication.",
    image: "/images/languenationale.jpeg",
    link: "/formations/langues-nationales",
  },
];

const computerActivities = [
  {
    title: "Informatique bureautique",
    category: "OFFICE AUTOMATION",
    description:
      "Maîtrisez Word, Excel, PowerPoint et les outils numériques essentiels pour vos études et votre travail.",
    image: "/images/center.png",
    link: "/formations/informatique-bureautique",
  },
  {
    title: "Programmation Web",
    category: "WEB DEVELOPMENT",
    description:
      "Apprenez à créer des sites web modernes avec HTML, CSS, JavaScript et les technologies du web.",
    image: "/images/informatique.png",
    link: "/formations/programmation-web",
  },
  {
    title: "Développement logiciel",
    category: "SOFTWARE DEVELOPMENT",
    description:
      "Découvrez la programmation et apprenez à concevoir des applications et des solutions informatiques.",
    image: "/images/informatiqu.png",
    link: "/formations/developpement-logiciel",
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <main>
      {/* ==================================
          NAVIGATION
      ================================== */}

      <header className="navbar">
        <Link href="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">A</span>
          <span>
            ANGLOPHONY
            <strong>DRC</strong>
          </span>
        </Link>

        {/* BOUTON HAMBURGER MOBILE */}

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* LIENS DE NAVIGATION */}

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >
          <Link href="/" onClick={closeMenu}>
            Accueil
          </Link>

          <Link href="#langues" onClick={closeMenu}>
            Langues
          </Link>

          <Link href="#informatique" onClick={closeMenu}>
            Informatique
          </Link>

          <Link href="#formations" onClick={closeMenu}>
            Formations
          </Link>

          <Link href="/inscription" onClick={closeMenu}>
            Inscription
          </Link>

          <Link href="/actualites" onClick={closeMenu}>
            Cultures
          </Link>

          <Link href="#contact" onClick={closeMenu}>
            Contact
          </Link>

          {/* BOUTON REJOIGNEZ-NOUS MOBILE */}

          <Link
            href="#contact"
            className="mobile-nav-button"
            onClick={closeMenu}
          >
            Rejoignez-nous
          </Link>
        </nav>

        {/* BOUTON REJOIGNEZ-NOUS DESKTOP */}

        <Link href="#contact" className="nav-button">
          Rejoignez-nous
        </Link>
      </header>

      {/* ==================================
          HERO 1 : LANGUES
      ================================== */}

      <section
        className="hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4, 18, 48, 0.88), rgba(4, 18, 48, 0.30)), url('/images/hero.jpeg')",
        }}
        id="langues"
      >
        <div className="hero-content">
          <span className="hero-label">ANGLOPHONY DRC</span>

          <div className="hero-buttons">
            <Link href="#formations" className="primary-button">
              Découvrir nos formations
            </Link>

            <Link href="#contact" className="secondary-button">
              Nous contacter
            </Link>
          </div>

          <div className="hero-stat">
            <strong>ÉDUCATION · LANGUES · CULTURE</strong>
            <span>Des compétences pour un avenir meilleur.</span>
          </div>
        </div>
      </section>

      {/* ==================================
          PRESENTATION LANGUES
      ================================== */}

      <section className="intro-section">
        <div className="intro-image">
          <img
            src="/images/hero.jpeg"
            alt="Activités éducatives d'Anglophony DRC"
          />

          <div className="image-caption">
            <strong>ANGLOPHONY DRC</strong>
            <span>Apprendre aujourd'hui, réussir demain.</span>
          </div>
        </div>

        <div className="intro-content">
          <span className="section-label">QUI SOMMES-NOUS ?</span>

          <h2>
            L'éducation et les langues au service du développement.
          </h2>

          <p>
            ANGLOPHONY DRC est une organisation engagée dans la promotion
            de l'éducation, de l'apprentissage des langues et du
            développement des compétences.
          </p>

          <p>
            Nous accompagnons les enfants, les jeunes et les adultes à
            travers des formations adaptées, des activités éducatives et
            des méthodes d'apprentissage pratiques.
          </p>

          <Link href="#formations" className="text-link">
            Découvrir nos activités →
          </Link>
        </div>
      </section>

      {/* ==================================
          FORMATIONS EN LANGUES
      ================================== */}

      <section className="activities-section" id="formations">
        <div className="section-heading">
          <span className="section-label">NOS FORMATIONS</span>

          <h2>Découvrez nos programmes linguistiques</h2>

          <p>
            Des formations adaptées à différents âges et niveaux pour
            développer vos compétences linguistiques.
          </p>
        </div>

        <div className="activities-grid">
          {languageActivities.map((activity, index) => (
            <article className="activity-card" key={activity.title}>
              <div className="activity-image">
                <img src={activity.image} alt={activity.title} />

                <span className="activity-number">
                  0{index + 1}
                </span>
              </div>

              <div className="activity-content">
                <span className="activity-category">
                  {activity.category}
                </span>

                <h3>{activity.title}</h3>

                <p>{activity.description}</p>

                <Link href={activity.link} className="card-link">
                  En savoir plus →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ==================================
          HERO 2 : INFORMATIQUE
      ================================== */}

      <section
        className="hero computer-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4, 18, 48, 0.90), rgba(4, 18, 48, 0.25)), url('/images/informatique.png')",
        }}
        id="informatique"
      >
        <div className="hero-content">
          <span className="hero-label">
            ANGLOPHONY DRC · DIGITAL SKILLS
          </span>

          <h1>
            Le numérique pour
            <span> construire l'avenir.</span>
          </h1>

          <p>
            Développez vos compétences en informatique bureautique,
            programmation et développement logiciel grâce à une
            formation pratique et progressive.
          </p>

          <div className="hero-buttons">
            <Link
              href="#formations-informatiques"
              className="primary-button"
            >
              Explorer les formations
            </Link>

            <Link href="#contact" className="secondary-button">
              Nous contacter
            </Link>
          </div>

          <div className="hero-stat">
            <strong>INFORMATIQUE · TECHNOLOGIE · INNOVATION</strong>
            <span>Apprendre le numérique, créer des solutions.</span>
          </div>
        </div>
      </section>

      {/* ==================================
          PRESENTATION INFORMATIQUE
      ================================== */}

      <section className="intro-section">
        <div className="intro-image">
          <img
            src="/images/center.jpeg"
            alt="Formation en informatique et compétences numériques"
          />

          <div className="image-caption">
            <strong>COMPÉTENCES NUMÉRIQUES</strong>
            <span>La technologie au service de l'apprentissage.</span>
          </div>
        </div>

        <div className="intro-content">
          <span className="section-label">
            INFORMATIQUE & PROGRAMMATION
          </span>

          <h2>
            Préparez-vous aux opportunités du monde numérique.
          </h2>

          <p>
            ANGLOPHONY DRC encourage également l'acquisition des
            compétences informatiques indispensables dans le monde
            académique et professionnel.
          </p>

          <p>
            Nos programmes permettent aux apprenants de maîtriser les
            outils bureautiques, de comprendre la programmation et de
            développer des solutions numériques.
          </p>

          <Link
            href="#formations-informatiques"
            className="text-link"
          >
            Voir les formations informatiques →
          </Link>
        </div>
      </section>

      {/* ==================================
          FORMATIONS INFORMATIQUES
      ================================== */}

      <section
        className="activities-section"
        id="formations-informatiques"
      >
        <div className="section-heading">
          <span className="section-label">
            NOS FORMATIONS NUMÉRIQUES
          </span>

          <h2>Développez vos compétences informatiques</h2>

          <p>
            Des connaissances pratiques pour étudier, travailler et
            innover dans un environnement numérique.
          </p>
        </div>

        <div className="activities-grid">
          {computerActivities.map((activity, index) => (
            <article className="activity-card" key={activity.title}>
              <div className="activity-image">
                <img src={activity.image} alt={activity.title} />

                <span className="activity-number">
                  0{index + 1}
                </span>
              </div>

              <div className="activity-content">
                <span className="activity-category">
                  {activity.category}
                </span>

                <h3>{activity.title}</h3>

                <p>{activity.description}</p>

                <Link href={activity.link} className="card-link">
                  En savoir plus →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ==================================
          CTA
      ================================== */}

      <section className="cta-section">
        <span className="section-label">REJOIGNEZ-NOUS</span>

        <h2>Prêt à développer vos compétences ?</h2>

        <p>
          Faites le premier pas vers votre avenir grâce à nos formations
          en langues et en informatique.
        </p>

        <Link href="#contact" className="cta-button">
          Commencer maintenant →
        </Link>
      </section>

      {/* ==================================
          FOOTER
      ================================== */}

      <footer className="footer" id="contact">
        <div className="footer-brand">
          <Link href="/" className="logo">
            <span className="logo-icon">A</span>

            <span>
              ANGLOPHONY
              <strong>DRC</strong>
            </span>
          </Link>

          <p>
            Ensemble pour une Anglophonie forte.
            <br />
            Éducation, langues et compétences numériques.
          </p>
        </div>

        <div className="footer-links">
          <h3>Navigation</h3>

          <Link href="/">Accueil</Link>
          <Link href="#langues">Langues</Link>
          <Link href="#informatique">Informatique</Link>
          <Link href="#formations">Formations</Link>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>

          <a href="mailto:contact@anglophonydrc.com">
            Envoyez-nous un email
          </a>

          <Link href="#contact">Nous contacter</Link>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} ANGLOPHONY DRC. Tous droits réservés.
        </div>
      </footer>
    </main>
  );
}
