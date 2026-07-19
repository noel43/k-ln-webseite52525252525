import React, { useState, useEffect } from "react";

export default function App() {
  const DISCORD_LINK = "https://discord.gg/e7xupxE8dB";

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<"home" | "updates" | "rules" | "apply">("home");
  const [updateFilter, setUpdateFilter] = useState<string>("all");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === "#updates") {
        setCurrentPage("updates");
      } else if (hash === "#regelwerke" || hash === "#rules") {
        setCurrentPage("rules");
      } else if (hash === "#bewerbung" || hash === "#apply") {
        setCurrentPage("apply");
      } else {
        setCurrentPage("home");
      }
    };

    handleHashChange(); // Execute on initial render

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (page: "home" | "updates" | "rules" | "apply") => {
    setMenuOpen(false);
    if (page === "home") {
      window.location.hash = "";
    } else if (page === "updates") {
      window.location.hash = "#updates";
    } else if (page === "rules") {
      window.location.hash = "#regelwerke";
    } else if (page === "apply") {
      window.location.hash = "#bewerbung";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFeaturesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (currentPage !== "home") {
      setCurrentPage("home");
      window.location.hash = "";
      setTimeout(() => {
        const featElem = document.getElementById("features");
        if (featElem) {
          featElem.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const featElem = document.getElementById("features");
      if (featElem) {
        featElem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const updatesData = [
    {
      id: "v1.2.5",
      version: "v1.2.5",
      title: "Wirtschafts & Justiz Update",
      date: "19. Juli 2026",
      desc: "Grundlegende Überarbeitung des Banken- und Steuersystems sowie neue Möglichkeiten für die Kölner Justiz.",
      category: "wirtschaft",
      changes: {
        new: [
          "Neues interaktives Steuersystem: Steuern werden nun dynamisch basierend auf dem Einkommen berechnet.",
          "Einführung von beglaubigten Verträgen für Gewerbetreibende direkt über das Justiz-Tablet.",
          "Haftbefehle können nun vom LSPD beantragt und von Richtern digital unterzeichnet werden."
        ],
        changed: [
          "Einstiegsgehälter für LSPD-Anwärter und LSMD-Praktikanten um 15% erhöht.",
          "Überarbeitung der Benutzeroberfläche der Bankautomaten (ATMs) für ein moderneres Design."
        ],
        fixed: [
          "Fehler behoben, bei dem die Kontohistorie nach einem Server-Neustart unvollständig war.",
          "Synchronisationsfehler bei gemeinsamen Fraktionskonten behoben."
        ]
      }
    },
    {
      id: "v1.2.0",
      version: "v1.2.0",
      title: "Polizei & Mapping Erneuerung",
      date: "28. Juni 2026",
      desc: "Riesiges Update für unser LSPD und wunderschöne neue MLOs im Kölner Stadtgebiet.",
      category: "lspd",
      changes: {
        new: [
          "Komplett neues, hochauflagiges MLO für das LSPD Hauptquartier am Rheinufer.",
          "Neue Streifenwagenflotte mit realistischem deutschen Blaulicht- und Martinshorn-System.",
          "Einführung des LSPD-Diensttablets zur effizienteren Erfassung von Akten und Bußgeldern."
        ],
        changed: [
          "Blitzer lösen nun erst ab einer Geschwindigkeitsüberschreitung von 10 km/h aus.",
          "Waffenkammer des LSPD restrukturiert und Dienstausrüstung angepasst."
        ],
        fixed: [
          "Fehler behoben, bei dem das Blaulicht an bestimmten Fahrzeugen nicht korrekt synchronisiert war."
        ]
      }
    },
    {
      id: "v1.1.5",
      version: "v1.1.5",
      title: "Performance & Lebensqualität",
      date: "10. Juni 2026",
      desc: "Fokus auf Serverstabilität, FPS-Optimierungen im Bereich Köln-Zentrum und Fehlerbehebungen.",
      category: "performance",
      changes: {
        new: [
          "Neuer automatischer Aufräum-Algorithmus für verlassene Fahrzeuge auf Straßen."
        ],
        changed: [
          "Die Reichweite und Audioqualität der Mumble-Sprachkanäle im Tunnelbereich verbessert."
        ],
        fixed: [
          "Frametime-Spikes beim Überqueren der Hohenzollernbrücke um 35% reduziert.",
          "Memory-Leak im Inventarsystem behoben, das zu Client-Abstürzen führen konnte.",
          "Kollisionen an diversen Kölner Ampelanlagen korrigiert."
        ]
      }
    },
    {
      id: "v1.1.0",
      version: "v1.1.0",
      title: "Krimisystem & Custom Fahrzeuge",
      date: "15. Mai 2026",
      desc: "Spannende neue Aktivitäten für die kriminelle Unterwelt und neue Import-Fahrzeuge für alle Bürger.",
      category: "mapping",
      changes: {
        new: [
          "Einführung von verdeckten Routen zur Beschaffung und Verarbeitung von illegalen Substanzen.",
          "Dynamische Dealer-Schnittstelle: Abnehmer wechseln nun alle 12 Stunden ihre Positionen.",
          "Über 15 neue, performance-optimierte Import-Fahrzeuge beim Autohändler verfügbar."
        ],
        changed: [
          "Schmuckraub-Cooldown auf 4dh erhöht, um das Balancing zu wahren.",
          "Kosten für Tuning-Modifikationen leicht angehoben."
        ],
        removed: [
          "Instabile Fahrzeugmodelle wurden entfernt, um Server-Crashes vorzubeugen."
        ]
      }
    }
  ];

  return (
    <div className="app-container">
      {/* CSS-Injektion für vollständige Autarkie der Landingpage im edlen Schwarz/Rot-Design */}
      <style>{`
        /* --- KÖLN RP LANDINGPAGE STYLES (BLACK & RED) --- */
        :root {
          --bg-dark: #060608;
          --bg-card: #0d0e12;
          --bg-card-hover: #14161c;
          --accent-red: #e50914;
          --accent-red-hover: #ff1f2d;
          --accent-red-glow: rgba(229, 9, 20, 0.4);
          --discord-purple: #5865f2;
          --discord-purple-hover: #7289da;
          --text-main: #f5f5f7;
          --text-muted: #a1a1aa;
          --border-color: rgba(229, 9, 20, 0.15);
          --border-color-hover: rgba(229, 9, 20, 0.4);
          --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          --font-display: 'Space Grotesk', system-ui, sans-serif;
        }

        /* Basis-Zuweisungen */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          scroll-behavior: smooth;
        }

        body {
          background-color: var(--bg-dark);
          color: var(--text-main);
          font-family: var(--font-sans);
          line-height: 1.6;
          overflow-x: hidden;
        }

        .app-container {
          background-color: var(--bg-dark);
          color: var(--text-main);
          font-family: var(--font-sans);
          min-height: 100vh;
          position: relative;
        }

        /* Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: var(--bg-dark);
        }
        ::-webkit-scrollbar-thumb {
          background: #1c1c24;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: var(--accent-red);
        }

        /* Background Glows */
        .glow-bg-1 {
          position: absolute;
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
          width: 100vw;
          max-width: 1400px;
          height: 600px;
          background: radial-gradient(circle, rgba(229, 9, 20, 0.1) 0%, rgba(6, 6, 8, 0) 70%);
          z-index: 1;
          pointer-events: none;
        }

        .glow-bg-2 {
          position: absolute;
          top: 45%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(229, 9, 20, 0.06) 0%, rgba(6, 6, 8, 0) 70%);
          z-index: 1;
          pointer-events: none;
        }

        /* Container & Sektionen */
        section {
          position: relative;
          z-index: 2;
          padding: 6.5rem 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
          scroll-margin-top: 80px;
        }

        /* Header & Navigation */
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 85px;
          background-color: rgba(6, 6, 8, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(229, 9, 20, 0.08);
          z-index: 1000;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }

        .header.scrolled {
          height: 75px;
          background-color: rgba(6, 6, 8, 0.95);
          border-bottom: 1px solid rgba(229, 9, 20, 0.15);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        .nav-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--text-main);
          text-decoration: none;
          letter-spacing: 1.5px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: transform 0.3s ease;
        }

        .logo:hover {
          transform: scale(1.02);
        }

        .logo-accent {
          color: var(--accent-red);
          text-shadow: 0 0 15px var(--accent-red-glow);
        }

        .nav-links {
          display: flex;
          list-style: none;
          align-items: center;
          gap: 2.25rem;
        }

        .nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--accent-red);
          box-shadow: 0 0 8px var(--accent-red-glow);
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: var(--text-main);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-btn {
          display: inline-block;
          background-color: var(--accent-red);
          color: var(--text-main);
          text-decoration: none;
          padding: 0.65rem 1.35rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 4px 15px rgba(229, 9, 20, 0.2);
        }

        .nav-btn:hover {
          background-color: var(--accent-red-hover);
          box-shadow: 0 6px 20px rgba(229, 9, 20, 0.4);
          transform: translateY(-2px);
        }

        /* Mobile Menu Button */
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          width: 30px;
          height: 20px;
          position: relative;
          z-index: 1001;
        }

        .mobile-menu-btn span {
          display: block;
          width: 100%;
          height: 2px;
          background-color: var(--text-main);
          position: absolute;
          transition: all 0.3s ease;
        }

        .mobile-menu-btn span:nth-child(1) { top: 0; }
        .mobile-menu-btn span:nth-child(2) { top: 9px; }
        .mobile-menu-btn span:nth-child(3) { bottom: 0; }

        .mobile-menu-btn.active span:nth-child(1) {
          transform: translateY(9px) rotate(45deg);
          background-color: var(--accent-red);
        }
        .mobile-menu-btn.active span:nth-child(2) {
          opacity: 0;
        }
        .mobile-menu-btn.active span:nth-child(3) {
          transform: translateY(-9px) rotate(-45deg);
          background-color: var(--accent-red);
        }

        /* Hero Section */
        .hero {
          min-height: 95vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding-top: 10rem;
          padding-bottom: 6rem;
        }

        .hero-badge {
          background: rgba(229, 9, 20, 0.08);
          border: 1px solid rgba(229, 9, 20, 0.25);
          color: var(--accent-red-hover);
          padding: 0.4rem 1rem;
          border-radius: 100px;
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 1.75rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 0 15px rgba(229, 9, 20, 0.05);
        }

        .hero-badge::before {
          content: '';
          display: inline-block;
          width: 8px;
          height: 8px;
          background-color: #22c55e;
          border-radius: 50%;
          box-shadow: 0 0 10px #22c55e;
        }

        .hero h1 {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          letter-spacing: -1px;
        }

        .hero-title-highlight {
          display: block;
          background: linear-gradient(135deg, #ffffff 30%, var(--accent-red-hover) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero p {
          font-size: clamp(1.05rem, 2vw, 1.25rem);
          color: var(--text-muted);
          max-width: 750px;
          margin: 0 auto 2.5rem auto;
          font-weight: 400;
        }

        .server-banner-container {
          margin-bottom: 2.5rem;
          width: 100%;
          max-width: 650px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border-color);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(229, 9, 20, 0.1);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .server-banner-container:hover {
          border-color: var(--border-color-hover);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(229, 9, 20, 0.25);
          transform: translateY(-3px);
        }

        .server-banner-img {
          width: 100%;
          height: auto;
          display: block;
        }

        .hero-buttons {
          display: flex;
          gap: 1.25rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.9rem 2rem;
          border-radius: 10px;
          font-weight: 700;
          font-size: 1rem;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }

        .btn-primary {
          background-color: var(--accent-red);
          color: var(--text-main);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 25px rgba(229, 9, 20, 0.3);
        }

        .btn-primary:hover {
          background-color: var(--accent-red-hover);
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(229, 9, 20, 0.45);
        }

        .btn-secondary {
          background-color: rgba(255, 255, 255, 0.03);
          color: var(--text-main);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.08);
          border-color: var(--border-color-hover);
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(229, 9, 20, 0.1);
        }

        /* Section Titles */
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header h2 {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 700;
          margin-bottom: 0.75rem;
          letter-spacing: -0.5px;
        }

        .section-header h2 span {
          color: var(--accent-red);
        }

        .section-header p {
          color: var(--text-muted);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Features Section */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 2.5rem 2rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at top left, rgba(229, 9, 20, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        .feature-card:hover {
          background-color: var(--bg-card-hover);
          border-color: var(--border-color-hover);
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 20px rgba(229, 9, 20, 0.08);
        }

        .feature-icon-wrapper {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
          background: rgba(229, 9, 20, 0.06);
          border: 1px solid rgba(229, 9, 20, 0.15);
          border-radius: 12px;
        }

        .feature-card h3 {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          color: var(--text-main);
        }

        .feature-card p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Rules Section - 3 edle Buttons nebeneinander */
        .rules-content {
          max-width: 900px;
          margin: 0 auto;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 3rem 2.5rem;
          text-align: center;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          position: relative;
        }

        .rules-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .rule-btn {
          background-color: rgba(229, 9, 20, 0.04);
          border: 1px solid var(--border-color);
          color: var(--text-main);
          padding: 1.5rem 1rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.05rem;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .rule-btn-icon {
          font-size: 2rem;
          transition: transform 0.3s ease;
        }

        .rule-btn:hover {
          background-color: rgba(229, 9, 20, 0.1);
          border-color: var(--accent-red-hover);
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(229, 9, 20, 0.2);
        }

        .rule-btn:hover .rule-btn-icon {
          transform: scale(1.15);
        }

        /* Apply Section */
        .apply-card {
          background: linear-gradient(135deg, rgba(229, 9, 20, 0.05) 0%, rgba(229, 9, 20, 0.01) 100%), var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 4rem 3rem;
          text-align: center;
          max-width: 850px;
          margin: 0 auto;
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.4);
          position: relative;
          overflow: hidden;
        }

        .apply-card::before {
          content: '';
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: rgba(229, 9, 20, 0.06);
          filter: blur(40px);
          border-radius: 50%;
        }

        .apply-badge {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.25);
          color: var(--accent-red-hover);
          padding: 0.35rem 0.9rem;
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
          display: inline-block;
        }

        .apply-card h2 {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3.5vw, 2.5rem);
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .apply-card p {
          color: var(--text-muted);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto 2.5rem auto;
          line-height: 1.7;
        }

        .apply-btn {
          background-color: var(--accent-red);
          color: var(--text-main);
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 8px 25px rgba(229, 9, 20, 0.25);
          padding: 1rem 2.25rem;
          border-radius: 10px;
          font-weight: 700;
          text-decoration: none;
          font-size: 1.05rem;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
        }

        .apply-btn:hover {
          background-color: var(--accent-red-hover);
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(229, 9, 20, 0.45);
        }

        /* Multi-page Navigation Style additions */
        .nav-link.active {
          color: var(--accent-red);
        }
        .nav-link.active::after {
          width: 100%;
        }

        /* Updates Section */
        .updates-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .updates-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
          margin-bottom: 3rem;
        }

        .filter-btn {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-btn:hover {
          border-color: var(--accent-red-hover);
          color: var(--text-main);
          background-color: rgba(229, 9, 20, 0.05);
        }

        .filter-btn.active {
          background-color: var(--accent-red);
          border-color: var(--accent-red);
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(229, 9, 20, 0.3);
        }

        .updates-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .update-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 2.5rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
          text-align: left;
        }

        .update-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at top left, rgba(229, 9, 20, 0.03) 0%, transparent 40%);
          pointer-events: none;
        }

        .update-card:hover {
          border-color: var(--border-color-hover);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 15px rgba(229, 9, 20, 0.05);
          transform: translateY(-2px);
        }

        .update-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 1rem;
        }

        .update-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .update-version {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid var(--accent-red);
          color: var(--accent-red-hover);
          font-family: var(--font-display);
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: 6px;
          font-size: 0.85rem;
        }

        .update-tag {
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 500;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          text-transform: uppercase;
        }

        .update-date {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .update-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.5rem;
        }

        .update-desc {
          color: var(--text-muted);
          font-size: 1rem;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .update-sections {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .update-section-title {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .update-items-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .update-item-bullet {
          font-size: 0.95rem;
          color: var(--text-muted);
          padding-left: 1.5rem;
          position: relative;
          line-height: 1.5;
        }

        .update-item-bullet::before {
          content: '•';
          position: absolute;
          left: 0.5rem;
          top: 0;
          font-weight: bold;
        }
        
        .bullet-new::before {
          color: #22c55e;
          content: '✓';
        }
        
        .bullet-fixed::before {
          color: #0ea5e9;
          content: '🛠';
          font-size: 0.75rem;
          top: 2px;
        }

        .bullet-changed::before {
          color: #eab308;
          content: '⚙';
          font-size: 0.85rem;
        }

        .bullet-removed::before {
          color: #ef4444;
          content: '✕';
        }

        .no-updates-found {
          text-align: center;
          padding: 4rem 2rem;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          color: var(--text-muted);
        }

        /* Footer */
        .footer {
          background-color: #030304;
          border-top: 1px solid rgba(229, 9, 20, 0.05);
          padding: 3rem 1.5rem;
          margin-top: 5rem;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .footer-logo {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
          text-decoration: none;
          margin-bottom: 1rem;
          display: inline-block;
        }

        .footer p {
          color: #4b5563;
          font-size: 0.9rem;
          max-width: 600px;
          margin: 0.5rem auto 0 auto;
          line-height: 1.5;
        }

        /* Mobile Viewports */
        @media (max-width: 768px) {
          .header {
            height: 75px;
          }

          .mobile-menu-btn {
            display: block;
          }

          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 280px;
            height: 100vh;
            background-color: var(--bg-card);
            border-left: 1px solid var(--border-color);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 2.25rem;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            box-shadow: -10px 0 30px rgba(0, 0, 0, 0.7);
            z-index: 1000;
          }

          .nav-links.active {
            right: 0;
          }

          .nav-btn {
            width: 80%;
            text-align: center;
          }

          section {
            padding: 4.5rem 1.25rem;
          }

          .hero {
            padding-top: 8rem;
            padding-bottom: 4rem;
          }

          .apply-card {
            padding: 2.5rem 1.5rem;
          }

          .rules-content {
            padding: 2rem 1.25rem;
          }

          .rules-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }
      `}</style>

      {/* Background Glows */}
      <div className="glow-bg-1"></div>
      <div className="glow-bg-2"></div>

      {/* Header / Navigation */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <button onClick={() => navigateTo("home")} className="logo" id="nav-logo" style={{ background: "none", border: "none", cursor: "pointer", display: "inline-flex" }}>
            <span className="logo-accent">KÖLN</span> RP
          </button>

          {/* Mobile Menu Button toggles menuOpen state */}
          <button
            className={`mobile-menu-btn ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü öffnen"
            id="mobile-nav-toggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`} id="nav-links-list">
            <li>
              <button
                className={`nav-link ${currentPage === "home" ? "active" : ""}`}
                onClick={() => navigateTo("home")}
                style={{ background: "none", border: "none", cursor: "pointer" }}
                id="link-home"
              >
                Startseite
              </button>
            </li>
            <li>
              <button
                className="nav-link"
                onClick={handleFeaturesClick}
                style={{ background: "none", border: "none", cursor: "pointer" }}
                id="link-features"
              >
                Features
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${currentPage === "updates" ? "active" : ""}`}
                onClick={() => navigateTo("updates")}
                style={{ background: "none", border: "none", cursor: "pointer" }}
                id="link-updates"
              >
                Updates
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${currentPage === "rules" ? "active" : ""}`}
                onClick={() => navigateTo("rules")}
                style={{ background: "none", border: "none", cursor: "pointer" }}
                id="link-rules"
              >
                Regelwerke
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${currentPage === "apply" ? "active" : ""}`}
                onClick={() => navigateTo("apply")}
                style={{ background: "none", border: "none", cursor: "pointer" }}
                id="link-apply"
              >
                Bewerbung
              </button>
            </li>
            <li>
              <a
                href={DISCORD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-btn"
                onClick={() => setMenuOpen(false)}
                id="btn-discord-nav"
              >
                Discord
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/* RENDER DYNAMIC PAGES based on active state */}
      {currentPage === "home" && (
        <>
          {/* Hero-Bereich */}
          <section id="home" className="hero">
            <div className="hero-badge" id="hero-badge-status">
              LIVE: Einreise geöffnet
            </div>
            <h1 id="hero-heading">
              Willkommen in
              <span className="hero-title-highlight">Köln RP</span>
            </h1>
            <p id="hero-text">
              Erlebe das realistischste und professionellste FiveM-Roleplay-Projekt
              im Herzen des Rheinlands. Einzigartige Systeme, faires Regelwerk,
              starkes Team.
            </p>
            <div className="hero-buttons" id="hero-action-buttons">
              <a
                href={DISCORD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                id="btn-discord-hero"
              >
                Jetzt Discord beitreten
              </a>
              <button onClick={() => navigateTo("rules")} className="btn btn-secondary" id="btn-rules-hero">
                Zu den Regeln
              </button>
            </div>
          </section>

          {/* Features-Bereich */}
          <section id="features">
            <div className="section-header" id="features-header">
              <h2>
                Unsere <span>Highlights</span>
              </h2>
              <p>Entdecke die Features, die Köln RP zu einem einzigartigen Erlebnis machen.</p>
            </div>
            <div className="features-grid" id="features-grid-cards">
              {/* Feature 1 */}
              <div className="feature-card" id="feat-card-rules">
                <div className="feature-icon-wrapper">⚖️</div>
                <h3>Faires Regelwerk</h3>
                <p>
                  Unsere Gesetze wurden optimiert, um maximale Fairness zu garantieren.
                  Spaß und faires Rollenspiel stehen bei uns an erster Stelle.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="feature-card" id="feat-card-factions">
                <div className="feature-icon-wrapper">🏢</div>
                <h3>Fraktions-Vielfalt</h3>
                <p>
                  LSPD, LSMD, Justiz oder kriminelle Gangs – für jeden Charakter das
                  Richtige. Lebe dein Leben genau so, wie du es dir vorstellst.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="feature-card" id="feat-card-border">
                <div className="feature-icon-wrapper">🛂</div>
                <h3>Professionelle Einreise</h3>
                <p>
                  Unser geschultes Einreiseamt filtert Trolle im Vorfeld heraus, um
                  das hohe Niveau unseres Servers zu bewahren.
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Updates-Bereich */}
      {currentPage === "updates" && (
        <section id="updates" className="updates-section" style={{ paddingTop: "10rem", minHeight: "80vh" }}>
          <div className="section-header" id="updates-header">
            <h2>
              Server <span>Updates</span> & Changelogs
            </h2>
            <p>Bleibe auf dem Laufenden mit den neuesten Anpassungen, Bugfixes und Erweiterungen auf Köln RP.</p>
          </div>

          <div className="updates-container" id="updates-container-box">
            {/* Filter-Bar */}
            <div className="updates-filter-bar" id="updates-filters">
              <button 
                className={`filter-btn ${updateFilter === "all" ? "active" : ""}`}
                onClick={() => setUpdateFilter("all")}
              >
                Alle Updates
              </button>
              <button 
                className={`filter-btn ${updateFilter === "wirtschaft" ? "active" : ""}`}
                onClick={() => setUpdateFilter("wirtschaft")}
              >
                ⚖️ Wirtschaft & Justiz
              </button>
              <button 
                className={`filter-btn ${updateFilter === "lspd" ? "active" : ""}`}
                onClick={() => setUpdateFilter("lspd")}
              >
                🚓 LSPD & Fraktionen
              </button>
              <button 
                className={`filter-btn ${updateFilter === "mapping" ? "active" : ""}`}
                onClick={() => setUpdateFilter("mapping")}
              >
                🗺️ Crime & Mapping
              </button>
              <button 
                className={`filter-btn ${updateFilter === "performance" ? "active" : ""}`}
                onClick={() => setUpdateFilter("performance")}
              >
                ⚙️ Performance & Fixes
              </button>
            </div>

            {/* Updates List */}
            <div className="updates-list" id="updates-cards-list">
              {updatesData
                .filter(update => updateFilter === "all" || update.category === updateFilter)
                .map(update => (
                  <div className="update-card" key={update.id} id={`update-${update.id}`}>
                    <div className="update-header">
                      <div className="update-meta">
                        <span className="update-version">{update.version}</span>
                        <span className="update-tag">{update.category}</span>
                      </div>
                      <span className="update-date">{update.date}</span>
                    </div>
                    <h3>{update.title}</h3>
                    <p className="update-desc">{update.desc}</p>
                    
                    <div className="update-sections">
                      {update.changes.new && update.changes.new.length > 0 && (
                        <div>
                          <h4 className="update-section-title">
                            <span style={{ color: "#22c55e" }}>🟢 Neuheiten</span>
                          </h4>
                          <ul className="update-items-list">
                            {update.changes.new.map((item, idx) => (
                              <li key={idx} className="update-item-bullet bullet-new">{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {update.changes.changed && update.changes.changed.length > 0 && (
                        <div>
                          <h4 className="update-section-title">
                            <span style={{ color: "#eab308" }}>⚙️ Änderungen</span>
                          </h4>
                          <ul className="update-items-list">
                            {update.changes.changed.map((item, idx) => (
                              <li key={idx} className="update-item-bullet bullet-changed">{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {update.changes.fixed && update.changes.fixed.length > 0 && (
                        <div>
                          <h4 className="update-section-title">
                            <span style={{ color: "#0ea5e9" }}>🛠️ Fehlerbehebungen</span>
                          </h4>
                          <ul className="update-items-list">
                            {update.changes.fixed.map((item, idx) => (
                              <li key={idx} className="update-item-bullet bullet-fixed">{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {update.changes.removed && update.changes.removed.length > 0 && (
                        <div>
                          <h4 className="update-section-title">
                            <span style={{ color: "#ef4444" }}>✕ Entfernt</span>
                          </h4>
                          <ul className="update-items-list">
                            {update.changes.removed.map((item, idx) => (
                              <li key={idx} className="update-item-bullet bullet-removed">{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

              {updatesData.filter(update => updateFilter === "all" || update.category === updateFilter).length === 0 && (
                <div className="no-updates-found">
                  Keine Updates in dieser Kategorie gefunden.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Regelwerk-Sektion */}
      {currentPage === "rules" && (
        <section id="regelwerke" style={{ paddingTop: "10rem", minHeight: "80vh" }}>
          <div className="section-header" id="rules-header">
            <h2>
              Offizielle <span>Regelwerke</span>
            </h2>
            <p>
              Klicke auf das jeweilige Dokument, um das offizielle Regelwerk einzusehen. Alle Regeln sind rechtsverbindlich.
            </p>
          </div>
          <div className="rules-content" id="rules-box">
            <div className="rules-grid" id="rules-buttons-grid">
              <a
                href="https://docs.google.com/document/d/1-9s-mu3aCedSziR5Xs40gTvgHUwlE9o9uDe1N0wk0so/edit?usp=drive_web"
                target="_blank"
                rel="noopener noreferrer"
                className="rule-btn"
                id="btn-rules-discord"
              >
                <span className="rule-btn-icon">💬</span>
                <span>Discord Regeln</span>
              </a>
              <a
                href="https://docs.google.com/document/d/1-9s-mu3aCedSziR5Xs40gTvgHUwlE9o9uDe1N0wk0so/edit?usp=drive_web"
                target="_blank"
                rel="noopener noreferrer"
                className="rule-btn"
                id="btn-rules-ingame"
              >
                <span className="rule-btn-icon">🎮</span>
                <span>In-Game Regeln</span>
              </a>
              <a
                href="https://docs.google.com/document/d/1CMNq5oqJ6I4IvGsMm3_XLd2EMB25yeJjWKZTG9vdRM4/edit?usp=drive_web"
                target="_blank"
                rel="noopener noreferrer"
                className="rule-btn"
                id="btn-rules-factions"
              >
                <span className="rule-btn-icon">🔥</span>
                <span>Fraktions-Regeln</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Bewerbungs-Sektion */}
      {currentPage === "apply" && (
        <section id="bewerbung" style={{ paddingTop: "10rem", minHeight: "80vh" }}>
          <div className="apply-card" id="apply-box">
            <div className="apply-badge" id="apply-badge-recruiting">
              Bewerbungsphase geöffnet
            </div>
            <h2>Werde Teil des Teams</h2>
            <p>
              Du möchtest Köln RP als Supporter oder Moderator unterstützen? Unser
              Bewerbungsverfahren läuft vollautomatisiert über unseren Discord-Bot ab.
            </p>
            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="apply-btn"
              id="btn-discord-apply"
            >
              <span>Jetzt über Discord bewerben</span>
            </a>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer" id="main-footer">
        <button onClick={() => navigateTo("home")} className="footer-logo" id="footer-logo-link" style={{ background: "none", border: "none", cursor: "pointer" }}>
          <span className="logo-accent">KÖLN</span> RP
        </button>
        <p id="footer-copyright">
          © 2026 Köln RP – Alle Rechte vorbehalten.
        </p>
        <p style={{ fontSize: "0.8rem", opacity: 0.5, marginTop: "0.25rem" }} id="footer-disclaimer">
          Dieses Projekt steht in keiner Verbindung mit Rockstar Games.
        </p>
      </footer>
    </div>
  );
}
