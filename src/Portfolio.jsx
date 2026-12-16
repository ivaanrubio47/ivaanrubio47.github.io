import { useState, useEffect, useRef } from "react";
import foto from './assets/fotocamisetamerida.jpeg';

const ACCENT_COLOR = "#E5A93C";
const TEXT_MUTED = "#B8B8B8";
const TEXT_SECONDARY = "#D4D4D4";
const BORDER_SUBTLE = "#2E2E2E";

const CV_DATA = {
  nombre: "Iván Rubio Murillo",
  titulo: "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma",
  ubicacion: "Mérida, España",
  email: "rubiomurilloivan@gmail.com",
  telefono: "+34 652425974",
  linkedin: "https://www.linkedin.com/in/-ivaanrubio/",
  github: "https://github.com/ivaanrubio47",
  sobreMi: "Desarrollador de aplicaciones con experiencia en resolución de problemas reales con empresas y proyectos propios. Apostando por el desarrollo autónomo y la mejora continua de mis habilidades. \n Experimentado también en la hostelería como camarero de terraza y barra en discoteca, con habilidades de comunicación y trabajo en equipo.",
  experiencia: [
    {
      empresa: "Veyve",
      puesto: "Desarrollador Multiplataforma",
      fechaInicio: "Marzo de 2026",
      fechaFin: "Junio de 2026",
      descripcion: "Prácticas de empresa desarrollando una aplicación de Networking",
      tecnologias: ["JavaScript", "TypeScript", "React JS", "React Native"],
    },
    {
      empresa: "La China 1928",
      puesto: "Camarero",
      fechaInicio: "Septiembre 2026 - Actualmente",
      descripcion: "Camarero en terrazas sirviendo cafés, copas, licores y cócteles, además de atender la barra en horario nocturno y ambiente de discoteca.",
      tecnologias: ["Trabajo en equipo", "Comunicación efectiva", "Gestión del tiempo"]
    },
  ],
  educacion: [
    {
      centro: "IES Albarregas",
      titulo: "Técnico Superior de DAM",
      fechaInicio: "2024",
      fechaFin: "2026",
      descripcion: "Aprendizaje de diversas tecnologías y realización de una aplicación funcional como Trabajo de Fin de Grado.",
    },
    {
      centro: "Colegio Salesianos María Auxiliadora de Mérida",
      titulo: "Bachillerato",
      fechaInicio: "2022",
      fechaFin: "2024",
      descripcion: "Realización de estudios post-obligatorios",
    },
  ],
  proyectos: [
    {
      nombre: "La China Inventario",
      descripcion: "Aplicación pensada para llevar el recuento de productos de un negocio de hostelería y llevar un control sobre las entradas de productos y gastos, además de poder listar productos que necesitan ser repuestos.\nLa aplicación está implementada actualmente y funcionando dentro del negocio, además los usuarios de esta (los camareros del negocio) están muy satisfechos con el resultado.",
      tecnologias: ["JavaScript", "React Native", "SQL"],
      destacado: true,
    },
    {
      nombre: "Book&Cut",
      descripcion: "Aplicación de gestión de citas para barberías en la cuál el usuario simplemente registrándose como cliente puede pedir cita con menos de 5 clicks en cualquier barbería de su zona. \n La aplicación estaba pensada para lanzarse tras su exposición como Trabajo de Fin de Grado pero el desarrollo no avanzó lamentablemente.",
      tecnologias: ["Spring Boot", "Flutter", "Java", "Dart"],
      destacado: true,
    },
    {
      nombre: "flash-entry-crypto-alert",
      descripcion: "Programa de monitorización de criptomonedas que permite al usuario recibir alertas en tiempo real cuando el baremo que configura dentro de la aplicación varía tanto arriba como abajo el precio de una criptomoneda que el usuario quiera llevar el control.",
      tecnologias: ["React Native"],
      destacado: false,
    },
    {
      nombre: "networking",
      descripcion: "Red social entre trabajadores para publicar eventos cercanos sobre tecnología. \n Este proyecto fue desarrollado por mi y más compañeros de clase durante nuestra etapa en las prácticas de empresa, la aplicación quedó en un estado 'base' en el que no era posible su funcionamiento, pero esperamos que los desarrolladores de la empresa siguienran nuestro trabajo y algún día podamos verla funcionando.",
      tecnologias: ["React Native", "React JS", "TypeScript", "JavaScript"],
      destacado: false,
    },
  ],
  habilidades: {
    tecnicas: [
      { nombre: "Spring Boot / Java", nivel: 90 },
      { nombre: "Flutter / Dart", nivel: 65 },
      { nombre: "React Native / JavaScript - TypeScript", nivel: 95 },
      { nombre: "SQL / MySql", nivel: 90 },
    ],
    blandas: ["Trabajo en equipo", "Comunicación efectiva", "Aprendizaje continuo"],
  },
  idiomas: [
    { idioma: "Español", nivel: "Nativo" },
    { idioma: "Inglés", nivel: "B1 - Certified by University of Oxford" },
  ],
  intereses: ["Desarrollo open source", "Diseño UI/UX", "Páginas web", "Videojuegos", "Full Stack Development", "Desarrollo móvil"],
};

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "educacion", label: "Educación" },
  { id: "contacto", label: "Contacto" },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, direction = "up" }) {
  const [ref, visible] = useReveal();
  const transforms = {
    up: "translateY(40px)",
    left: "translateX(-40px)",
    right: "translateX(40px)"
  };
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : (transforms[direction] || "translateY(40px)"),
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

function SkillBar({ nombre, nivel, delay }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{ marginBottom: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", alignItems: "baseline" }}>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "#fff",
          fontWeight: 700,
        }}>
          {nombre}
        </span>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)",
          color: ACCENT_COLOR,
          fontWeight: 700
        }}>
          {nivel}%
        </span>
      </div>
      <div style={{ height: "2px", background: BORDER_SUBTLE, position: "relative" }}>
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: "100%",
          width: visible ? `${nivel}%` : "0%",
          background: ACCENT_COLOR,
          transition: `width 1.2s cubic-bezier(0.25,1,0.5,1) ${delay}s`,
        }} />
      </div>
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "5px 14px",
      fontSize: "clamp(0.75rem, 1.3vw, 0.85rem)",
      fontWeight: 700,
      fontFamily: "'Playfair Display', serif",
      fontStyle: "italic",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      border: `1px solid ${BORDER_SUBTLE}`,
      color: TEXT_SECONDARY,
      background: "#0D0D0D",
    }}>
      {children}
    </span>
  );
}

export default function Portfolio() {
  const activeSection = useScrollSpy(NAV_ITEMS.map(item => item.id));
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) setMenuOpen(false);
  }, [scrollY]);

  const scrollToSection = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const containerPadding = isMobile ? "0 1.25rem" : "0 4rem";
  const sectionPadding = isMobile ? "5rem 0" : "9rem 0";
  const baseFont = { fontFamily: "'Playfair Display', serif" };

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", ...baseFont, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700;1,900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${ACCENT_COLOR}; color: #000; }
        a { color: inherit; text-decoration: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: ${BORDER_SUBTLE}; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:none} }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>

      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrollY > 40 || menuOpen ? "#000" : "transparent",
        borderBottom: scrollY > 40 ? `1px solid ${ACCENT_COLOR}` : "none",
        transition: "background 0.4s",
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: containerPadding,
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span
            onClick={() => scrollToSection("inicio")}
            style={{
              ...baseFont,
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: "clamp(1.15rem, 2vw, 1.35rem)",
              letterSpacing: "0.05em",
              cursor: "pointer",
              color: "#fff",
              textTransform: "uppercase",
            }}
          >
            Iván Rubio
          </span>

          {!isMobile && (
            <div style={{ display: "flex", gap: "2.2rem" }}>
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    ...baseFont,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: activeSection === item.id ? "#fff" : ACCENT_COLOR,
                    borderBottom: activeSection === item.id ? `2px solid ${ACCENT_COLOR}` : "2px solid transparent",
                    paddingBottom: "4px",
                    transition: "color 0.3s",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {isMobile && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
              style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              {[0, 1, 2].map(index => (
                <span
                  key={index}
                  style={{
                    display: "block",
                    width: "26px",
                    height: "2px",
                    background: "#fff",
                    transition: "transform 0.3s, opacity 0.3s",
                    transform: menuOpen
                      ? index === 0
                        ? "rotate(45deg) translate(5px,6px)"
                        : index === 2
                          ? "rotate(-45deg) translate(5px,-6px)"
                          : "none"
                      : "none",
                    opacity: menuOpen && index === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          )}
        </div>

        {isMobile && menuOpen && (
          <div style={{ background: "#000", borderTop: `1px solid ${BORDER_SUBTLE}` }}>
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  display: "block",
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "1.1rem 1.25rem",
                  textAlign: "left",
                  ...baseFont,
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: activeSection === item.id ? "#fff" : ACCENT_COLOR,
                  borderBottom: `1px solid ${BORDER_SUBTLE}`,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <section id="inicio" style={{
        minHeight: "100vh",
        background: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: isMobile ? "110px 1.25rem 5rem" : "0 4rem",
        position: "relative",
      }}>
        {!isMobile && (
          <div style={{ position: "absolute", top: 0, bottom: 0, right: "4rem", width: "1px", background: BORDER_SUBTLE }} />
        )}

        <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
          <div style={{ opacity: 0, animation: "fadeUp 0.7s ease 0.1s forwards" }}>
            <p style={{
              ...baseFont,
              fontStyle: "italic",
              fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
              letterSpacing: "0.25em",
              color: ACCENT_COLOR,
              marginBottom: "2rem",
              textTransform: "uppercase",
              fontWeight: 700
            }}>
              Portfolio & CV — {new Date().getFullYear()}
              <span style={{ animation: "blink 1.2s step-end infinite", marginLeft: "6px" }}>_</span>
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto", gap: isMobile ? "2.5rem" : "4rem", alignItems: "flex-end" }}>
            <div>
              <div style={{ opacity: 0, animation: "fadeUp 0.9s ease 0.2s forwards" }}>
                <h1 style={{
                  ...baseFont,
                  fontWeight: 900,
                  fontStyle: "italic",
                  fontSize: "clamp(3.5rem, 13vw, 11.5rem)",
                  lineHeight: 0.88,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  color: "#fff",
                  marginBottom: "2rem",
                }}>
                  {CV_DATA.nombre.split(" ").map((parte, index) => (
                    <span key={index} style={{ display: "block" }}>{parte}</span>
                  ))}
                </h1>
              </div>

              <div style={{ opacity: 0, animation: "fadeUp 0.7s ease 0.4s forwards" }}>
                <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "1.25rem", maxWidth: "560px" }} />
                <p style={{
                  ...baseFont,
                  fontStyle: "italic",
                  fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)",
                  color: TEXT_SECONDARY,
                  lineHeight: 1.5,
                  maxWidth: "560px",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em"
                }}>
                  {CV_DATA.titulo}
                </p>
                <p style={{
                  ...baseFont,
                  fontStyle: "italic",
                  fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
                  color: TEXT_MUTED,
                  marginTop: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase"
                }}>
                  {CV_DATA.ubicacion}
                </p>
              </div>

              <div style={{ opacity: 0, animation: "fadeUp 0.7s ease 0.55s forwards", display: "flex", gap: "1rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
                <button
                  onClick={() => scrollToSection("proyectos")}
                  style={{
                    background: ACCENT_COLOR,
                    color: "#000",
                    border: "none",
                    padding: "14px 32px",
                    cursor: "pointer",
                    ...baseFont,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={e => { e.target.style.background = "#fff"; }}
                  onMouseLeave={e => { e.target.style.background = ACCENT_COLOR; }}
                >
                  Ver proyectos
                </button>
                <button
                  onClick={() => scrollToSection("contacto")}
                  style={{
                    background: "transparent",
                    color: "#fff",
                    border: `1px solid ${TEXT_MUTED}`,
                    padding: "14px 32px",
                    cursor: "pointer",
                    ...baseFont,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = ACCENT_COLOR; e.target.style.color = ACCENT_COLOR; }}
                  onMouseLeave={e => { e.target.style.borderColor = TEXT_MUTED; e.target.style.color = "#fff"; }}
                >
                  Contactar
                </button>
              </div>
            </div>

            <div style={{ opacity: 0, animation: "fadeUp 0.7s ease 0.5s forwards", display: "flex", justifyContent: isMobile ? "flex-start" : "flex-end" }}>
              <img
                src={foto}
                alt="Iván Rubio"
                style={{
                  width: isMobile ? "180px" : "270px",
                  height: isMobile ? "220px" : "330px",
                  objectFit: "cover",
                  objectPosition: "center top",
                  filter: "grayscale(100%) contrast(1.1)",
                  border: `1px solid ${BORDER_SUBTLE}`
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <div style={{ borderTop: `1px solid ${ACCENT_COLOR}`, borderBottom: `1px solid ${ACCENT_COLOR}`, overflow: "hidden", padding: "15px 0" }}>
        <div style={{ display: "flex", animation: "marquee 22s linear infinite", whiteSpace: "nowrap" }}>
          {Array.from({ length: 8 }).map((_, index) => (
            <span
              key={index}
              style={{
                ...baseFont,
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                color: ACCENT_COLOR,
                letterSpacing: "0.2em",
                marginRight: "4rem",
                textTransform: "uppercase"
              }}
            >
              {CV_DATA.titulo} ◆ {CV_DATA.ubicacion} ◆ Disponible ◆
            </span>
          ))}
        </div>
      </div>

      <section id="sobre-mi" style={{ padding: sectionPadding }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: containerPadding }}>
          <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "3rem" }} />
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 2fr", gap: isMobile ? "3rem" : "8rem", alignItems: "start" }}>
            <Reveal direction={isMobile ? "up" : "left"}>
              <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.22em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1rem" }}>
                02 — Sobre mí
              </p>
              <h2 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.88, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: "2.5rem" }}>
                QUIÉN<br />SOY
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {CV_DATA.idiomas.map(lang => (
                  <div key={lang.idioma} style={{ borderLeft: `2px solid ${ACCENT_COLOR}`, paddingLeft: "14px" }}>
                    <p style={{ ...baseFont, fontWeight: 700, fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)", textTransform: "uppercase", letterSpacing: "0.08em", color: "#fff" }}>
                      {lang.idioma}
                    </p>
                    <p style={{ ...baseFont, fontStyle: "italic", fontSize: "clamp(0.88rem, 1.5vw, 0.98rem)", color: TEXT_MUTED, marginTop: "2px" }}>
                      {lang.nivel}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
            <div>
              <Reveal direction={isMobile ? "up" : "right"}>
                <p style={{ ...baseFont, fontWeight: 700, fontStyle: "italic", fontSize: isMobile ? "1.35rem" : "1.95rem", lineHeight: 1.35, textTransform: "uppercase", letterSpacing: "0.02em", color: TEXT_SECONDARY, marginBottom: "3rem" }}>
                  {CV_DATA.sobreMi}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", borderTop: `1px solid ${BORDER_SUBTLE}` }}>
                  {[
                    { label: "Email", value: CV_DATA.email, href: `mailto:${CV_DATA.email}` },
                    { label: "Teléfono", value: CV_DATA.telefono, href: `tel:${CV_DATA.telefono}` },
                    { label: "LinkedIn", value: "Ver perfil ↗", href: CV_DATA.linkedin },
                    { label: "GitHub", value: "Ver repos ↗", href: CV_DATA.github },
                  ].map(({ label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: "block",
                        padding: "1.35rem 0",
                        borderBottom: `1px solid ${BORDER_SUBTLE}`,
                        transition: "padding-left 0.2s",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.paddingLeft = "8px"; }}
                      onMouseLeave={e => { e.currentTarget.style.paddingLeft = "0"; }}
                    >
                      <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.8rem, 1.3vw, 0.9rem)", letterSpacing: "0.2em", textTransform: "uppercase", color: ACCENT_COLOR, marginBottom: "6px" }}>
                        {label}
                      </p>
                      <p style={{ ...baseFont, fontWeight: 700, fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)", color: "#fff", wordBreak: "break-all" }}>
                        {value}
                      </p>
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="experiencia" style={{ padding: sectionPadding }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: containerPadding }}>
          <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "3rem" }} />
          <Reveal>
            <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.22em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1rem" }}>
              03 — Experiencia
            </p>
            <h2 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.5rem, 8vw, 8rem)", lineHeight: 0.87, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: "4rem" }}>
              TRAYECTORIA
            </h2>
          </Reveal>
          {CV_DATA.experiencia.map((exp, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "180px 1fr",
                gap: isMobile ? "1rem" : "4rem",
                padding: "2.5rem 0",
                borderBottom: `1px solid ${BORDER_SUBTLE}`,
              }}>
                <div>
                  <p style={{ ...baseFont, fontStyle: "italic", fontSize: "clamp(0.82rem, 1.3vw, 0.92rem)", letterSpacing: "0.12em", color: TEXT_MUTED, textTransform: "uppercase", lineHeight: 1.7 }}>
                    {exp.fechaInicio}{exp.fechaFin ? <><br />{exp.fechaFin}</> : null}
                  </p>
                  <p style={{ ...baseFont, fontWeight: 700, fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)", color: ACCENT_COLOR, marginTop: "8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {exp.empresa}
                  </p>
                </div>
                <div>
                  <h3 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.01em", lineHeight: 1.05, marginBottom: "1rem" }}>
                    {exp.puesto}
                  </h3>
                  <p style={{ ...baseFont, fontStyle: "italic", fontSize: "clamp(1rem, 1.8vw, 1.15rem)", color: TEXT_SECONDARY, lineHeight: 1.75, marginBottom: "1.5rem" }}>
                    {exp.descripcion}
                  </p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {exp.tecnologias.map(tech => <Tag key={tech}>{tech}</Tag>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="proyectos" style={{ padding: sectionPadding }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: containerPadding }}>
          <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "3rem" }} />
          <Reveal>
            <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.22em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1rem" }}>
              04 — Proyectos
            </p>
            <h2 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.5rem, 8vw, 8rem)", lineHeight: 0.87, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: "4rem" }}>
              TRABAJO
            </h2>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {CV_DATA.proyectos.map((proyecto, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "80px 1fr",
                    gap: isMobile ? "1rem" : "3rem",
                    padding: "2.5rem 0",
                    borderBottom: `1px solid ${ACCENT_COLOR}`,
                    alignItems: "start",
                    transition: "background 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#0D0D0D"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "2.2rem", color: ACCENT_COLOR, lineHeight: 1 }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap", marginBottom: "0.85rem" }}>
                      <h3 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(1.6rem, 4vw, 3rem)", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 1 }}>
                        {proyecto.nombre}
                      </h3>
                      {proyecto.destacado && (
                        <span style={{
                          ...baseFont,
                          fontStyle: "italic",
                          fontWeight: 700,
                          fontSize: "clamp(0.75rem, 1.3vw, 0.85rem)",
                          letterSpacing: "0.16em",
                          color: ACCENT_COLOR,
                          textTransform: "uppercase",
                          border: `1px solid ${ACCENT_COLOR}`,
                          padding: "4px 12px"
                        }}>
                          Destacado
                        </span>
                      )}
                    </div>
                    <p style={{ ...baseFont, fontStyle: "italic", fontSize: "clamp(1rem, 1.8vw, 1.15rem)", color: TEXT_SECONDARY, lineHeight: 1.75, marginBottom: "1.25rem", whiteSpace: "pre-line" }}>
                      {proyecto.descripcion}
                    </p>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {proyecto.tecnologias.map(tech => <Tag key={tech}>{tech}</Tag>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="habilidades" style={{ padding: sectionPadding }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: containerPadding }}>
          <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "3rem" }} />
          <Reveal>
            <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.22em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1rem" }}>
              05 — Habilidades
            </p>
            <h2 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.5rem, 8vw, 8rem)", lineHeight: 0.87, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: "4rem" }}>
              SKILLS
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "3rem" : "8rem" }}>
            <div>
              <Reveal>
                <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.88rem, 1.5vw, 1rem)", letterSpacing: "0.2em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "2rem" }}>
                  — Técnicas
                </p>
              </Reveal>
              {CV_DATA.habilidades.tecnicas.map((hab, index) => (
                <SkillBar key={hab.nombre} nombre={hab.nombre} nivel={hab.nivel} delay={index * 0.08} />
              ))}
            </div>
            <div>
              <Reveal delay={0.1}>
                <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.88rem, 1.5vw, 1rem)", letterSpacing: "0.2em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "2rem" }}>
                  — Blandas
                </p>
                <div style={{ marginBottom: "3.5rem" }}>
                  {CV_DATA.habilidades.blandas.map((hab, index) => (
                    <div key={index} style={{ padding: "1.2rem 0", borderBottom: `1px solid ${BORDER_SUBTLE}`, display: "flex", alignItems: "center", gap: "1.5rem" }}>
                      <span style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "1.8rem", color: ACCENT_COLOR, lineHeight: 1 }}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span style={{ ...baseFont, fontWeight: 700, fontStyle: "italic", fontSize: "clamp(1rem, 1.8vw, 1.15rem)", textTransform: "uppercase", letterSpacing: "0.06em", color: "#fff" }}>
                        {hab}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.88rem, 1.5vw, 1rem)", letterSpacing: "0.2em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1.5rem" }}>
                  — Intereses
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {CV_DATA.intereses.map((interes, index) => (
                    <span
                      key={index}
                      style={{
                        ...baseFont,
                        fontStyle: "italic",
                        fontWeight: 700,
                        fontSize: "clamp(0.8rem, 1.4vw, 0.9rem)",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        border: `1px solid ${BORDER_SUBTLE}`,
                        color: TEXT_SECONDARY,
                        background: "#0D0D0D",
                        padding: "7px 16px"
                      }}
                    >
                      {interes}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="educacion" style={{ padding: sectionPadding }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: containerPadding }}>
          <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "3rem" }} />
          <Reveal>
            <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.22em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1rem" }}>
              06 — Educación
            </p>
            <h2 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(2.5rem, 8vw, 8rem)", lineHeight: 0.87, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: "4rem" }}>
              FORMACIÓN
            </h2>
          </Reveal>
          {CV_DATA.educacion.map((edu, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "180px 1fr",
                gap: isMobile ? "0.75rem" : "4rem",
                padding: "2.5rem 0",
                borderBottom: `1px solid ${BORDER_SUBTLE}`,
              }}>
                <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.14em", color: TEXT_MUTED, textTransform: "uppercase", lineHeight: 1.7 }}>
                  {edu.fechaInicio}<br />{edu.fechaFin}
                </p>
                <div>
                  <h3 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(1.4rem, 3vw, 2.2rem)", textTransform: "uppercase", letterSpacing: "-0.01em", lineHeight: 1.1, marginBottom: "0.6rem" }}>
                    {edu.titulo}
                  </h3>
                  <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)", color: ACCENT_COLOR, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.85rem" }}>
                    {edu.centro}
                  </p>
                  {edu.descripcion && (
                    <p style={{ ...baseFont, fontStyle: "italic", fontSize: "clamp(1rem, 1.7vw, 1.1rem)", color: TEXT_SECONDARY, lineHeight: 1.75 }}>
                      {edu.descripcion}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contacto" style={{ padding: sectionPadding }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: containerPadding }}>
          <div style={{ height: "1px", background: BORDER_SUBTLE, marginBottom: "3rem" }} />
          <Reveal>
            <p style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.22em", color: ACCENT_COLOR, textTransform: "uppercase", marginBottom: "1rem" }}>
              07 — Contacto
            </p>
            <h2 style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(3rem, 12vw, 12rem)", lineHeight: 0.87, textTransform: "uppercase", letterSpacing: "-0.03em", marginBottom: "4rem" }}>
              HABLEMOS.
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "2.5rem" : "8rem" }}>
            <Reveal direction={isMobile ? "up" : "left"}>
              <p style={{ ...baseFont, fontStyle: "italic", fontSize: isMobile ? "1.1rem" : "1.35rem", color: TEXT_SECONDARY, lineHeight: 1.75, textTransform: "uppercase", letterSpacing: "0.02em" }}>
                ¿Tienes una propuesta, proyecto o simplemente quieres hablar? Estoy abierto a nuevas oportunidades.
              </p>
            </Reveal>
            <Reveal direction={isMobile ? "up" : "right"}>
              <div>
                {[
                  { label: "Email", value: CV_DATA.email, href: `mailto:${CV_DATA.email}` },
                  { label: "Teléfono", value: CV_DATA.telefono, href: `tel:${CV_DATA.telefono}` },
                  { label: "LinkedIn", value: "linkedin.com/in/-ivaanrubio", href: CV_DATA.linkedin },
                  { label: "GitHub", value: "github.com/ivaanrubio47", href: CV_DATA.github },
                ].map(({ label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "1.35rem 0",
                      borderBottom: `1px solid ${BORDER_SUBTLE}`,
                      gap: "1rem",
                      transition: "padding-left 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.paddingLeft = "10px"; }}
                    onMouseLeave={e => { e.currentTarget.style.paddingLeft = "0"; }}
                  >
                    <span style={{ ...baseFont, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", letterSpacing: "0.2em", textTransform: "uppercase", color: ACCENT_COLOR, flexShrink: 0 }}>
                      {label}
                    </span>
                    <span style={{ ...baseFont, fontWeight: 700, fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)", color: "#fff", wordBreak: "break-all", textAlign: "right" }}>
                      {value} →
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer style={{
        borderTop: `1px solid ${BORDER_SUBTLE}`,
        padding: isMobile ? "1.5rem 1.25rem" : "1.75rem 4rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "0.75rem"
      }}>
        <span style={{ ...baseFont, fontWeight: 900, fontStyle: "italic", fontSize: "clamp(1rem, 1.6vw, 1.15rem)", letterSpacing: "0.05em", textTransform: "uppercase", color: "#fff" }}>
          Iván Rubio Murillo
        </span>
        <span style={{ ...baseFont, fontStyle: "italic", fontSize: "clamp(0.82rem, 1.3vw, 0.92rem)", letterSpacing: "0.14em", color: TEXT_MUTED, textTransform: "uppercase" }}>
          © {new Date().getFullYear()} — Todos los derechos reservados
        </span>
      </footer>
    </div>
  );
}