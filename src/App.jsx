import { useState, useEffect, useRef } from "react";
import { Shield, FileSearch, BarChart3, Brain, CheckCircle, ArrowRight, ChevronDown, Menu, X, Zap, Lock, Globe, Users, Clock, TrendingUp, Mail, Phone, MapPin, Star, Building2, Scale, FileText, Layers, Settings, BookOpen, Search, AlertTriangle, LogIn } from "lucide-react";

// ─── Intersection Observer Hook ───
function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsInView(true); observer.unobserve(entry.target); }
    }, { threshold: 0.1, ...options });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, isInView];
}

// ─── Animated Section Wrapper ───
function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, isInView] = useInView();
  return (
    <div ref={ref} className={className}
      style={{ opacity: isInView ? 1 : 0, transform: isInView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

// ─── Colors & Styles ───
const C = {
  navy: "#0B1426", navyLight: "#111D33", navyMid: "#162240",
  accent: "#3B82F6", accentLight: "#60A5FA", accentCyan: "#06B6D4",
  white: "#FFFFFF", gray50: "#F8FAFC", gray100: "#F1F5F9",
  gray200: "#E2E8F0", gray400: "#94A3B8", gray500: "#64748B",
  gray600: "#475569", gray800: "#1E293B",
  gradientBlue: "linear-gradient(135deg, #3B82F6, #06B6D4)",
  gradientDark: "linear-gradient(180deg, #0B1426, #162240)",
};

// ─── Navigation ───
function NavBar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { id: "home", label: "Accueil" }, { id: "products", label: "Produits" },
    { id: "pricing", label: "Tarifs" }, { id: "contact", label: "Contact" },
  ];
  const APP_LOGIN_URL = "http://localhost:8080/";
  const nav = (id) => { setPage(id); setMobileOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(11,20,38,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.navyMid}` : "none",
      transition: "all 0.3s ease" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => nav("home")}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: C.gradientBlue,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Scale size={20} color="#fff" />
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: C.white, letterSpacing: "-0.02em" }}>
            My Legal Copilot
          </span>
        </div>
        {/* Desktop */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="desktop-nav">
          {links.map(l => (
            <button key={l.id} onClick={() => nav(l.id)}
              style={{ background: "none", border: "none", color: page === l.id ? C.accentLight : C.gray400,
                fontSize: 14, fontWeight: 500, cursor: "pointer", padding: "4px 0",
                borderBottom: page === l.id ? `2px solid ${C.accent}` : "2px solid transparent",
                transition: "all 0.2s" }}>
              {l.label}
            </button>
          ))}
          <a href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 6, color: C.gray400,
              fontSize: 14, fontWeight: 500, textDecoration: "none", padding: "4px 0",
              borderBottom: "2px solid transparent", transition: "all 0.2s", cursor: "pointer" }}
            onMouseEnter={e => { e.currentTarget.style.color = C.white; }}
            onMouseLeave={e => { e.currentTarget.style.color = C.gray400; }}>
            <LogIn size={15} /> Accès Client
          </a>
          <button onClick={() => nav("contact")}
            style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 8,
              padding: "10px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer",
              transition: "all 0.2s" }}
            onMouseEnter={e => e.target.style.background = C.accentLight}
            onMouseLeave={e => e.target.style.background = C.accent}>
            Demander une démo
          </button>
        </div>
        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: "none", border: "none", color: C.white, cursor: "pointer", display: "none" }}
          className="mobile-toggle">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: C.navy, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}
          className="mobile-menu">
          {links.map(l => (
            <button key={l.id} onClick={() => nav(l.id)}
              style={{ background: "none", border: "none", color: page === l.id ? C.accentLight : C.gray400,
                fontSize: 16, fontWeight: 500, cursor: "pointer", textAlign: "left", padding: "8px 0" }}>
              {l.label}
            </button>
          ))}
          <a href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 8, color: C.accentCyan,
              fontSize: 16, fontWeight: 500, textDecoration: "none", padding: "8px 0" }}>
            <LogIn size={16} /> Accès Client
          </a>
        </div>
      )}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

// ─── Footer ───
function Footer({ setPage }) {
  const nav = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <footer style={{ background: C.navy, borderTop: `1px solid ${C.navyMid}`, padding: "64px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: C.gradientBlue,
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Scale size={18} color="#fff" />
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: C.white }}>My Legal Copilot</span>
            </div>
            <p style={{ color: C.gray500, fontSize: 14, lineHeight: 1.7 }}>
              L'intelligence juridique augmentée pour la dette privée. Analyse, négocie et structure vos contrats avec la puissance de l'IA.
            </p>
          </div>
          <div>
            <h4 style={{ color: C.gray400, fontSize: 12, fontWeight: 600, textTransform: "uppercase",
              letterSpacing: "0.08em", marginBottom: 16 }}>Produits</h4>
            {["Gestion NDA", "Revue de contrats", "Term Sheets", "Compliance"].map(t => (
              <p key={t} style={{ color: C.gray500, fontSize: 14, marginBottom: 8, cursor: "pointer" }}
                onClick={() => nav("products")}>{t}</p>
            ))}
          </div>
          <div>
            <h4 style={{ color: C.gray400, fontSize: 12, fontWeight: 600, textTransform: "uppercase",
              letterSpacing: "0.08em", marginBottom: 16 }}>Entreprise</h4>
            {[["Tarifs", "pricing"], ["Contact", "contact"], ["À propos", "home"]].map(([t, id]) => (
              <p key={t} style={{ color: C.gray500, fontSize: 14, marginBottom: 8, cursor: "pointer" }}
                onClick={() => nav(id)}>{t}</p>
            ))}
          </div>
          <div>
            <h4 style={{ color: C.gray400, fontSize: 12, fontWeight: 600, textTransform: "uppercase",
              letterSpacing: "0.08em", marginBottom: 16 }}>Contact</h4>
            <p style={{ color: C.gray500, fontSize: 14, marginBottom: 8 }}>contact@mylegalcopilot.com</p>
            <p style={{ color: C.gray500, fontSize: 14, marginBottom: 8 }}>+33 1 42 00 00 00</p>
            <p style={{ color: C.gray500, fontSize: 14 }}>Paris, France</p>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.navyMid}`, paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: C.gray600, fontSize: 13 }}>© 2026 My Legal Copilot. Tous droits réservés.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Mentions légales", "Politique de confidentialité", "CGU"].map(t => (
              <span key={t} style={{ color: C.gray600, fontSize: 13, cursor: "pointer" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App Screenshot Mockup ───
function AppMockup({ title, subtitle, children, dark = false }) {
  return (
    <div style={{ borderRadius: 16, overflow: "hidden",
      border: `1px solid ${dark ? C.navyMid : C.gray200}`,
      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)", background: dark ? C.navyLight : "#fff" }}>
      {/* Browser chrome */}
      <div style={{ background: dark ? C.navy : C.gray100, padding: "12px 16px",
        display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${dark ? C.navyMid : C.gray200}` }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ flex: 1, textAlign: "center" }}>
          <span style={{ color: dark ? C.gray500 : C.gray400, fontSize: 12 }}>mylegalcopilot.com</span>
        </div>
      </div>
      {/* Content */}
      <div style={{ padding: 24 }}>
        {title && <h4 style={{ color: dark ? C.white : C.gray800, fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{title}</h4>}
        {subtitle && <p style={{ color: dark ? C.gray400 : C.gray500, fontSize: 13, marginBottom: 16 }}>{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

// ─── KPI Card (for mockups) ───
function KPICard({ value, label, color = C.accent }) {
  return (
    <div style={{ background: C.gray50, borderRadius: 10, padding: "16px 12px", textAlign: "center",
      border: `1px solid ${C.gray200}`, flex: 1, minWidth: 80 }}>
      <div style={{ fontSize: 24, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: 10, color: C.gray500, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ═══════════════════════════════════════
// PAGE: ACCUEIL
// ═══════════════════════════════════════
function HomePage({ setPage }) {
  const nav = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.gradientDark, minHeight: "100vh", display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden", paddingTop: 72 }}>
        {/* Glow effects */}
        <div style={{ position: "absolute", top: "10%", left: "15%", width: 400, height: 400,
          borderRadius: "50%", background: "rgba(59,130,246,0.06)", filter: "blur(100px)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "10%", width: 300, height: 300,
          borderRadius: "50%", background: "rgba(6,182,212,0.05)", filter: "blur(80px)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", position: "relative", zIndex: 1 }}>
          <FadeIn>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.navyMid,
              borderRadius: 100, padding: "6px 16px", marginBottom: 24, border: `1px solid ${C.navyLight}` }}>
              <Zap size={14} color={C.accentCyan} />
              <span style={{ color: C.accentCyan, fontSize: 13, fontWeight: 500 }}>Propulsé par l'IA Claude</span>
            </div>
            <h1 style={{ color: C.white, fontSize: 52, fontWeight: 700, lineHeight: 1.12,
              letterSpacing: "-0.03em", marginBottom: 24 }}>
              L'intelligence juridique augmentée pour la{" "}
              <span style={{ backgroundImage: C.gradientBlue, WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent" }}>dette privée</span>
            </h1>
            <p style={{ color: C.gray400, fontSize: 18, lineHeight: 1.7, marginBottom: 40, maxWidth: 500 }}>
              Analysez vos NDA, structurez vos term sheets et auditez vos contrats de crédit 10x plus vite.
              My Legal Copilot automatise le travail juridique répétitif pour les fonds de dette, banques et conseils.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button onClick={() => nav("contact")}
                style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 10,
                  padding: "14px 28px", fontSize: 16, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}
                onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.target.style.transform = "translateY(0)"}>
                Demander une démo <ArrowRight size={18} />
              </button>
              <button onClick={() => nav("products")}
                style={{ background: "transparent", color: C.gray400, border: `1px solid ${C.navyMid}`,
                  borderRadius: 10, padding: "14px 28px", fontSize: 16, fontWeight: 500, cursor: "pointer",
                  transition: "all 0.2s" }}
                onMouseEnter={e => { e.target.style.borderColor = C.gray500; e.target.style.color = C.white; }}
                onMouseLeave={e => { e.target.style.borderColor = C.navyMid; e.target.style.color = C.gray400; }}>
                Découvrir les produits
              </button>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <AppMockup title="Gestion NDA" subtitle="Vue d'ensemble — 6 NDAs analysés" dark>
              <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                {[["6", "NDAs reçus", C.accent], ["5", "Traités", "#10B981"], ["2", "Risque élevé", "#EF4444"]].map(([v, l, c]) => (
                  <div key={l} style={{ background: C.navyMid, borderRadius: 8, padding: "12px 10px",
                    textAlign: "center", flex: 1, minWidth: 70 }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: c }}>{v}</div>
                    <div style={{ fontSize: 9, color: C.gray500, textTransform: "uppercase", marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: C.navyMid, borderRadius: 8, padding: 12 }}>
                {[["VOLT-NDA.docx", "Medium", "10 modifs"], ["Facility-NDA.docx", "High", "12 modifs"]].map(([f, r, m]) => (
                  <div key={f} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "8px 0", borderBottom: `1px solid ${C.navy}` }}>
                    <span style={{ color: C.gray400, fontSize: 13 }}>{f}</span>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4,
                        background: r === "High" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)",
                        color: r === "High" ? "#EF4444" : "#F59E0B" }}>{r}</span>
                      <span style={{ color: C.gray500, fontSize: 12 }}>{m}</span>
                    </div>
                  </div>
                ))}
              </div>
            </AppMockup>
          </FadeIn>
        </div>
      </section>

      {/* ─── LOGOS BAR ─── */}
      <section style={{ background: C.white, padding: "48px 24px", borderBottom: `1px solid ${C.gray200}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ color: C.gray500, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em",
            fontWeight: 500, marginBottom: 32 }}>
            Ils nous font confiance
          </p>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 48, flexWrap: "wrap", opacity: 0.4 }}>
            {["Ares Management", "Tikehau Capital", "Ardian", "Eurazeo", "Idinvest", "BPI France"].map(name => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Building2 size={20} color={C.gray600} />
                <span style={{ color: C.gray600, fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VALUE PROPS ─── */}
      <section style={{ background: C.white, padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ color: C.gray800, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 16 }}>
                Pourquoi My Legal Copilot ?
              </h2>
              <p style={{ color: C.gray500, fontSize: 18, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
                Une plateforme conçue pour les professionnels de la dette privée qui veulent
                aller plus vite sans sacrifier la rigueur juridique.
              </p>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
            {[
              { icon: <Clock size={24} />, title: "10x plus rapide", desc: "Réduisez de 90% le temps de revue et de négociation de vos NDA. L'IA analyse, compare et propose des mark-ups en quelques minutes." },
              { icon: <Shield size={24} />, title: "Risque maîtrisé", desc: "Scoring automatique des clauses à risque, benchmarking contre votre base de précédents, alertes sur les écarts à la market practice." },
              { icon: <TrendingUp size={24} />, title: "Décisions éclairées", desc: "Term sheets pré-remplies à partir de votre bibliothèque, comparaison intelligente des grilles unitranche et senior, historique complet." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ padding: 32, borderRadius: 16, border: `1px solid ${C.gray200}`,
                  transition: "all 0.3s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 24px rgba(59,130,246,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.gray200; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(59,130,246,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center", color: C.accent, marginBottom: 20 }}>
                    {item.icon}
                  </div>
                  <h3 style={{ color: C.gray800, fontSize: 20, fontWeight: 600, marginBottom: 12 }}>{item.title}</h3>
                  <p style={{ color: C.gray500, fontSize: 15, lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MODULES OVERVIEW ─── */}
      <section style={{ background: C.gray50, padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ color: C.gray800, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 16 }}>
                Trois modules, une plateforme
              </h2>
              <p style={{ color: C.gray500, fontSize: 18, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
                Chaque étape de votre workflow juridique est couverte, de la réception du NDA à la structuration du term sheet.
              </p>
            </div>
          </FadeIn>
          {[
            { icon: <FileText size={28} />, title: "Gestion NDA", badge: "Analyse & Mark-up",
              desc: "Recevez, analysez et négociez vos NDA automatiquement. L'IA identifie les clauses sensibles, propose des modifications alignées sur votre market practice, et génère un rapport de risque complet.",
              features: ["Analyse IA en 30 secondes", "Scoring de risque automatique", "Base de précédents intelligente", "Export mark-up Word"],
              mockup: (
                <div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                    <KPICard value="6" label="NDAs reçus" />
                    <KPICard value="5" label="Traités" color="#10B981" />
                    <KPICard value="2" label="Risque élevé" color="#EF4444" />
                    <KPICard value="10.8" label="Modifs/NDA" color={C.gray600} />
                  </div>
                  <div style={{ background: C.gray100, borderRadius: 8, padding: 12, fontSize: 13 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.gray200}`, color: C.gray500, fontWeight: 600 }}>
                      <span>Fichier</span><span>Risque</span>
                    </div>
                    {[["VOLT-NDA.docx", "Medium"], ["Facility-NDA.docx", "High"], ["Numans-NDA.docx", "Low"]].map(([f, r]) => (
                      <div key={f} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.gray200}` }}>
                        <span style={{ color: C.gray800 }}>{f}</span>
                        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4,
                          background: r === "High" ? "#FEE2E2" : r === "Medium" ? "#FEF3C7" : "#D1FAE5",
                          color: r === "High" ? "#DC2626" : r === "Medium" ? "#D97706" : "#059669" }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            },
            { icon: <FileSearch size={28} />, title: "Revue de contrats", badge: "Extraction & Comparaison",
              desc: "Extrayez automatiquement les termes clés de vos contrats de crédit, comparez-les à vos Heads of Terms, et identifiez les écarts critiques avant la signature.",
              features: ["Extraction intelligente des clauses", "Comparaison contrat vs HoT", "Analyse des écarts", "Rapport d'audit détaillé"],
              mockup: (
                <div>
                  <div style={{ background: C.gray100, borderRadius: 8, padding: 16, marginBottom: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.gray800, marginBottom: 8 }}>Projet Falcon — Contrat de crédit</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      {[["Maturité", "5 ans"], ["Spread", "E + 450 bps"], ["DSCR", "1.20x"], ["Leverage", "5.5x"]].map(([k, v]) => (
                        <div key={k} style={{ background: "#fff", borderRadius: 6, padding: "8px 12px" }}>
                          <div style={{ fontSize: 10, color: C.gray500, textTransform: "uppercase" }}>{k}</div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: C.gray800, marginTop: 2 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <div style={{ flex: 1, background: "#D1FAE5", borderRadius: 6, padding: 8, textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "#059669" }}>12</div>
                      <div style={{ fontSize: 10, color: "#059669" }}>Conformes</div>
                    </div>
                    <div style={{ flex: 1, background: "#FEF3C7", borderRadius: 6, padding: 8, textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "#D97706" }}>3</div>
                      <div style={{ fontSize: 10, color: "#D97706" }}>Écarts</div>
                    </div>
                    <div style={{ flex: 1, background: "#FEE2E2", borderRadius: 6, padding: 8, textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "#DC2626" }}>1</div>
                      <div style={{ fontSize: 10, color: "#DC2626" }}>Critique</div>
                    </div>
                  </div>
                </div>
              )
            },
            { icon: <BarChart3 size={28} />, title: "Term Sheets", badge: "Structuration & Bibliothèque",
              desc: "Constituez votre bibliothèque de term sheets de référence et laissez l'IA pré-remplir intelligemment vos grilles unitranche et senior à partir de vos précédents deals.",
              features: ["Bibliothèque de référence", "Complétion IA intelligente", "Grilles unitranche & senior", "Export professionnel"],
              mockup: (
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.gray800, marginBottom: 12 }}>Bibliothèque de référence</div>
                  <div style={{ background: C.gray100, borderRadius: 8, overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", padding: "8px 12px",
                      fontSize: 11, color: C.gray500, fontWeight: 600, borderBottom: `1px solid ${C.gray200}` }}>
                      <span>Deal</span><span>Type</span><span>Statut</span>
                    </div>
                    {[["Project Eagle", "Unitranche", "Finalisé"], ["Project Hawk", "Senior", "Brouillon"], ["Project Falcon", "Unitranche", "Finalisé"]].map(([d, t, s]) => (
                      <div key={d} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", padding: "10px 12px",
                        fontSize: 13, borderBottom: `1px solid ${C.gray200}`, alignItems: "center" }}>
                        <span style={{ color: C.gray800, fontWeight: 500 }}>{d}</span>
                        <span style={{ color: C.gray500 }}>{t}</span>
                        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, width: "fit-content",
                          background: s === "Finalisé" ? "#D1FAE5" : "#E0E7FF",
                          color: s === "Finalisé" ? "#059669" : "#4F46E5" }}>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            },
          ].map((mod, i) => (
            <FadeIn key={i} delay={0.1}>
              <div style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
                gap: 64, alignItems: "center", marginBottom: i < 2 ? 80 : 0,
                direction: i % 2 !== 0 ? "rtl" : "ltr" }}>
                <div style={{ direction: "ltr" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(59,130,246,0.08)",
                    borderRadius: 100, padding: "6px 14px", marginBottom: 16 }}>
                    <span style={{ color: C.accent, fontSize: 13, fontWeight: 500 }}>{mod.badge}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div style={{ color: C.accent }}>{mod.icon}</div>
                    <h3 style={{ color: C.gray800, fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em" }}>{mod.title}</h3>
                  </div>
                  <p style={{ color: C.gray500, fontSize: 16, lineHeight: 1.7, marginBottom: 24 }}>{mod.desc}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {mod.features.map(f => (
                      <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <CheckCircle size={16} color="#10B981" />
                        <span style={{ color: C.gray600, fontSize: 14 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => nav("products")}
                    style={{ marginTop: 24, background: "none", border: "none", color: C.accent,
                      fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                    En savoir plus <ArrowRight size={16} />
                  </button>
                </div>
                <div style={{ direction: "ltr" }}>
                  <AppMockup>{mod.mockup}</AppMockup>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{ background: C.navy, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, textAlign: "center" }}>
              {[
                { value: "2M+", label: "Clauses analysées" },
                { value: "10x", label: "Plus rapide" },
                { value: "98%", label: "Précision IA" },
                { value: "50+", label: "Fonds clients" },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: 44, fontWeight: 700, backgroundImage: C.gradientBlue,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 8 }}>{s.value}</div>
                  <div style={{ color: C.gray500, fontSize: 14, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: C.white, padding: "96px 24px" }}>
        <FadeIn>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ color: C.gray800, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 16 }}>
              Prêt à transformer votre workflow juridique ?
            </h2>
            <p style={{ color: C.gray500, fontSize: 18, lineHeight: 1.7, marginBottom: 40 }}>
              Rejoignez les fonds de dette et banques qui ont déjà adopté My Legal Copilot.
              Réservez une démo personnalisée avec notre équipe.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
              <button onClick={() => nav("contact")}
                style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 10,
                  padding: "16px 32px", fontSize: 16, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}>
                Demander une démo <ArrowRight size={18} />
              </button>
              <button onClick={() => nav("pricing")}
                style={{ background: "transparent", color: C.gray600, border: `1px solid ${C.gray200}`,
                  borderRadius: 10, padding: "16px 32px", fontSize: 16, fontWeight: 500, cursor: "pointer" }}>
                Voir les tarifs
              </button>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════
// PAGE: PRODUITS
// ═══════════════════════════════════════
function ProductsPage({ setPage }) {
  const [activeTab, setActiveTab] = useState(0);
  const nav = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const modules = [
    {
      id: "nda", icon: <FileText size={24} />, label: "Gestion NDA",
      hero: "Automatisez l'analyse et la négociation de vos NDA",
      heroSub: "De la réception à la signature, My Legal Copilot analyse vos NDAs en 30 secondes, identifie les clauses à risque et propose des mark-ups alignés sur votre market practice.",
      features: [
        { icon: <Brain size={20} />, title: "Analyse IA instantanée", desc: "L'IA extrait et catégorise chaque clause du NDA, évalue le niveau de risque et génère un rapport structuré." },
        { icon: <Search size={20} />, title: "Recherche sémantique", desc: "Retrouvez instantanément des clauses similaires dans votre base de précédents par recherche en langage naturel." },
        { icon: <AlertTriangle size={20} />, title: "Scoring de risque", desc: "Chaque NDA reçoit un score de risque basé sur l'analyse de ses clauses, avec des alertes sur les points critiques." },
        { icon: <Layers size={20} />, title: "Base de précédents", desc: "Constituez automatiquement votre référentiel de NDAs traités pour alimenter la market practice et accélérer les futures négociations." },
        { icon: <Users size={20} />, title: "Gestion des providers", desc: "Centralisez et gérez vos contreparties, suivez l'historique des échanges et les documents associés." },
        { icon: <Settings size={20} />, title: "Workflow configurable", desc: "Personnalisez vos guidelines d'analyse, vos signataires et vos règles de validation selon votre organisation." },
      ],
    },
    {
      id: "review", icon: <FileSearch size={24} />, label: "Revue de contrats",
      hero: "Comparez vos contrats à vos Heads of Terms en un clic",
      heroSub: "Extrayez automatiquement les termes clés de vos contrats de crédit, comparez-les aux HoT négociés et identifiez chaque écart avant la signature.",
      features: [
        { icon: <FileText size={20} />, title: "Extraction des termes", desc: "L'IA lit votre contrat et extrait automatiquement les termes financiers, covenants, conditions suspensives et clauses opérationnelles." },
        { icon: <Layers size={20} />, title: "Comparaison HoT", desc: "Comparaison côte-à-côte entre le contrat final et les Heads of Terms pour identifier immédiatement les divergences." },
        { icon: <AlertTriangle size={20} />, title: "Détection des écarts", desc: "Les écarts sont classés par sévérité : conformes, écarts mineurs, écarts critiques nécessitant une action." },
        { icon: <BookOpen size={20} />, title: "Rapport d'audit", desc: "Générez un rapport d'audit complet exportable en PDF, prêt à être partagé avec le comité d'investissement." },
        { icon: <Brain size={20} />, title: "Analyse multi-documents", desc: "Traitez simultanément le contrat, les HoT et les annexes pour une vue complète de la documentation." },
        { icon: <CheckCircle size={20} />, title: "Validation workflow", desc: "Circuit de validation intégré avec suivi des commentaires et approbations par les parties prenantes." },
      ],
    },
    {
      id: "termsheets", icon: <BarChart3 size={24} />, label: "Term Sheets",
      hero: "Structurez vos grilles de termes intelligemment",
      heroSub: "Constituez votre bibliothèque de term sheets de référence et utilisez l'IA pour pré-remplir automatiquement vos nouvelles grilles à partir de vos précédents deals.",
      features: [
        { icon: <BookOpen size={20} />, title: "Bibliothèque de référence", desc: "Centralisez tous vos term sheets passés dans une bibliothèque organisée par type (unitranche, senior, mezzanine)." },
        { icon: <Brain size={20} />, title: "Complétion IA", desc: "L'IA analyse votre bibliothèque et pré-remplit automatiquement les grilles de votre nouveau deal avec les termes les plus pertinents." },
        { icon: <BarChart3 size={20} />, title: "Grilles unitranche & senior", desc: "Templates spécialisés pour chaque type de financement avec les champs standard du marché." },
        { icon: <TrendingUp size={20} />, title: "Benchmarking", desc: "Comparez vos termes aux tendances du marché et à vos deals précédents pour valider votre positionnement." },
        { icon: <FileText size={20} />, title: "Export professionnel", desc: "Exportez vos term sheets en format Word ou PDF avec votre charte graphique pour les envoyer aux contreparties." },
        { icon: <Lock size={20} />, title: "Contrôle d'accès", desc: "Gérez finement qui peut voir, modifier ou valider chaque projet de term sheet dans votre équipe." },
      ],
    },
  ];

  const current = modules[activeTab];

  return (
    <div>
      {/* Hero */}
      <section style={{ background: C.gradientDark, paddingTop: 120, paddingBottom: 80 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <FadeIn>
            <h1 style={{ color: C.white, fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 16 }}>
              Nos produits
            </h1>
            <p style={{ color: C.gray400, fontSize: 18, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
              Trois modules complémentaires pour couvrir l'intégralité de votre workflow juridique en dette privée.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Module Tabs */}
      <section style={{ background: C.white, borderBottom: `1px solid ${C.gray200}`, position: "sticky", top: 72, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", gap: 0 }}>
          {modules.map((m, i) => (
            <button key={m.id} onClick={() => setActiveTab(i)}
              style={{ background: "none", border: "none", borderBottom: `3px solid ${activeTab === i ? C.accent : "transparent"}`,
                padding: "16px 24px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                color: activeTab === i ? C.accent : C.gray500, fontWeight: activeTab === i ? 600 : 500,
                fontSize: 15, transition: "all 0.2s", flex: 1, justifyContent: "center" }}>
              {m.icon} {m.label}
            </button>
          ))}
        </div>
      </section>

      {/* Module Detail */}
      <section style={{ background: C.white, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn key={activeTab}>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ color: C.accent }}>{current.icon}</div>
                <span style={{ color: C.accent, fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{current.label}</span>
              </div>
              <h2 style={{ color: C.gray800, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 16 }}>
                {current.hero}
              </h2>
              <p style={{ color: C.gray500, fontSize: 17, maxWidth: 700, margin: "0 auto", lineHeight: 1.7 }}>
                {current.heroSub}
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
              {current.features.map((f, i) => (
                <div key={i} style={{ padding: 28, borderRadius: 14, border: `1px solid ${C.gray200}`,
                  transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.boxShadow = "0 8px 24px rgba(59,130,246,0.08)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.gray200; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(59,130,246,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center", color: C.accent, marginBottom: 16 }}>
                    {f.icon}
                  </div>
                  <h4 style={{ color: C.gray800, fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{f.title}</h4>
                  <p style={{ color: C.gray500, fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* AI Capabilities */}
      <section style={{ background: C.gray50, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <h2 style={{ color: C.gray800, fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 16 }}>
                Propulsé par l'IA de pointe
              </h2>
              <p style={{ color: C.gray500, fontSize: 17, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
                My Legal Copilot s'appuie sur les derniers modèles de langage pour offrir une compréhension juridique sans précédent.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
              {[
                { icon: <Brain size={22} />, title: "Compréhension contextuelle", desc: "L'IA comprend le contexte juridique de la dette privée et adapte ses analyses au secteur." },
                { icon: <Globe size={22} />, title: "Multilingue", desc: "Analysez des contrats en français, anglais, ou dans un mélange des deux — courant dans le private debt." },
                { icon: <Lock size={22} />, title: "Données sécurisées", desc: "Vos documents restent privés. Aucune donnée n'est utilisée pour entraîner des modèles tiers." },
                { icon: <Zap size={22} />, title: "Apprentissage continu", desc: "Plus vous utilisez MLC, plus l'IA s'adapte à vos préférences et votre market practice." },
              ].map((item, i) => (
                <div key={i} style={{ background: C.white, padding: 28, borderRadius: 14, border: `1px solid ${C.gray200}` }}>
                  <div style={{ color: C.accentCyan, marginBottom: 16 }}>{item.icon}</div>
                  <h4 style={{ color: C.gray800, fontSize: 15, fontWeight: 600, marginBottom: 8 }}>{item.title}</h4>
                  <p style={{ color: C.gray500, fontSize: 14, lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.navy, padding: "64px 24px", textAlign: "center" }}>
        <FadeIn>
          <h3 style={{ color: C.white, fontSize: 28, fontWeight: 700, marginBottom: 16 }}>
            Envie de voir MLC en action ?
          </h3>
          <button onClick={() => nav("contact")}
            style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 10,
              padding: "14px 28px", fontSize: 16, fontWeight: 600, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 8 }}>
            Réserver une démo <ArrowRight size={18} />
          </button>
        </FadeIn>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════
// PAGE: TARIFS
// ═══════════════════════════════════════
function PricingPage({ setPage }) {
  const [annual, setAnnual] = useState(true);
  const nav = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const plans = [
    {
      name: "Starter", desc: "Pour les équipes qui démarrent",
      price: annual ? "490" : "590", period: "/mois",
      seats: "Jusqu'à 3 utilisateurs",
      modules: ["Gestion NDA"],
      features: ["Analyse IA des NDA", "Scoring de risque", "Base de précédents (100 NDAs)", "Support email"],
      cta: "Commencer",
      highlight: false,
    },
    {
      name: "Professional", desc: "Pour les fonds en croissance",
      price: annual ? "990" : "1 190", period: "/mois",
      seats: "Jusqu'à 10 utilisateurs",
      modules: ["Gestion NDA", "Revue de contrats"],
      features: ["Tout Starter +", "Revue de contrats & HoT", "Recherche sémantique avancée", "Base illimitée", "Export mark-up Word", "Support prioritaire"],
      cta: "Choisir Professional",
      highlight: true,
    },
    {
      name: "Enterprise", desc: "Pour les grandes organisations",
      price: "Sur mesure", period: "",
      seats: "Utilisateurs illimités",
      modules: ["Gestion NDA", "Revue de contrats", "Term Sheets"],
      features: ["Tout Professional +", "Module Term Sheets complet", "Bibliothèque de référence", "SSO & API", "Onboarding dédié", "Account manager"],
      cta: "Nous contacter",
      highlight: false,
    },
  ];

  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    { q: "Puis-je commencer avec un seul module et ajouter les autres plus tard ?", a: "Absolument. My Legal Copilot est conçu de façon modulaire. Vous pouvez démarrer avec la Gestion NDA et ajouter la Revue de contrats ou les Term Sheets quand votre équipe est prête. La montée en charge est simple et sans friction." },
    { q: "Comment fonctionne la tarification par siège ?", a: "Chaque plan inclut un nombre de sièges (utilisateurs nommés). Vous pouvez ajouter des sièges supplémentaires à tout moment. Les sièges additionnels sont facturés au prorata du plan choisi, à partir de 99€/mois/siège." },
    { q: "Mes données sont-elles sécurisées ?", a: "Oui. Vos documents sont chiffrés au repos et en transit. Nous ne partageons jamais vos données avec des tiers et elles ne sont pas utilisées pour entraîner des modèles IA. Nous sommes hébergés en Europe (France) et conformes au RGPD." },
    { q: "Quelle est la durée d'engagement ?", a: "Les plans annuels bénéficient d'une réduction de ~17%. Les plans mensuels sont sans engagement. Pour le plan Enterprise, nous proposons des contrats adaptés à vos besoins." },
    { q: "Proposez-vous un essai gratuit ?", a: "Nous proposons une démo personnalisée suivie d'un POC (Proof of Concept) de 2 semaines sur vos propres documents pour que vous puissiez évaluer la solution dans vos conditions réelles." },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ background: C.gradientDark, paddingTop: 120, paddingBottom: 80 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <FadeIn>
            <h1 style={{ color: C.white, fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 16 }}>
              Des tarifs clairs et modulaires
            </h1>
            <p style={{ color: C.gray400, fontSize: 18, maxWidth: 600, margin: "0 auto", lineHeight: 1.7, marginBottom: 32 }}>
              Choisissez les modules dont vous avez besoin, ajoutez des sièges à la demande.
              Pas de coûts cachés.
            </p>
            {/* Toggle */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: C.navyMid,
              borderRadius: 100, padding: 4 }}>
              <button onClick={() => setAnnual(false)}
                style={{ background: !annual ? C.accent : "transparent", color: !annual ? "#fff" : C.gray400,
                  border: "none", borderRadius: 100, padding: "8px 20px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                Mensuel
              </button>
              <button onClick={() => setAnnual(true)}
                style={{ background: annual ? C.accent : "transparent", color: annual ? "#fff" : C.gray400,
                  border: "none", borderRadius: 100, padding: "8px 20px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                Annuel <span style={{ fontSize: 12, opacity: 0.8 }}>-17%</span>
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Plans */}
      <section style={{ background: C.white, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {plans.map((plan, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ padding: 36, borderRadius: 16,
                  border: `${plan.highlight ? "2px" : "1px"} solid ${plan.highlight ? C.accent : C.gray200}`,
                  background: plan.highlight ? "rgba(59,130,246,0.02)" : C.white,
                  position: "relative", height: "100%", display: "flex", flexDirection: "column" }}>
                  {plan.highlight && (
                    <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                      background: C.accent, color: "#fff", fontSize: 12, fontWeight: 600,
                      padding: "4px 16px", borderRadius: 100 }}>
                      Le plus populaire
                    </div>
                  )}
                  <h3 style={{ color: C.gray800, fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{plan.name}</h3>
                  <p style={{ color: C.gray500, fontSize: 14, marginBottom: 24 }}>{plan.desc}</p>
                  <div style={{ marginBottom: 8 }}>
                    <span style={{ color: C.gray800, fontSize: 40, fontWeight: 700 }}>{plan.price}</span>
                    {plan.period && <span style={{ color: C.gray500, fontSize: 16 }}>{plan.period}</span>}
                  </div>
                  <p style={{ color: C.gray400, fontSize: 13, marginBottom: 24 }}>{plan.seats}</p>
                  <div style={{ marginBottom: 16 }}>
                    <p style={{ color: C.gray500, fontSize: 12, fontWeight: 600, textTransform: "uppercase",
                      letterSpacing: "0.05em", marginBottom: 8 }}>Modules inclus</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {plan.modules.map(m => (
                        <span key={m} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6,
                          background: "rgba(59,130,246,0.08)", color: C.accent, fontWeight: 500 }}>{m}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ flex: 1, marginBottom: 24 }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                        <CheckCircle size={14} color="#10B981" />
                        <span style={{ color: C.gray600, fontSize: 14 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => nav("contact")}
                    style={{ width: "100%", padding: "14px 0", borderRadius: 10, fontSize: 15, fontWeight: 600,
                      cursor: "pointer", transition: "all 0.2s",
                      background: plan.highlight ? C.accent : "transparent",
                      color: plan.highlight ? "#fff" : C.accent,
                      border: plan.highlight ? "none" : `2px solid ${C.accent}` }}>
                    {plan.cta}
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Seat pricing note */}
          <FadeIn>
            <div style={{ marginTop: 48, textAlign: "center", padding: 32, background: C.gray50,
              borderRadius: 14, border: `1px solid ${C.gray200}` }}>
              <Users size={24} color={C.accent} style={{ marginBottom: 12 }} />
              <h4 style={{ color: C.gray800, fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Sièges additionnels</h4>
              <p style={{ color: C.gray500, fontSize: 15, lineHeight: 1.7, maxWidth: 600, margin: "0 auto" }}>
                Besoin de plus d'utilisateurs ? Ajoutez des sièges à partir de <strong style={{ color: C.gray800 }}>99€/mois</strong> par utilisateur.
                Volume discounts disponibles à partir de 20 sièges. Contactez-nous pour un devis personnalisé.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: C.gray50, padding: "80px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <FadeIn>
            <h2 style={{ color: C.gray800, fontSize: 32, fontWeight: 700, textAlign: "center",
              letterSpacing: "-0.02em", marginBottom: 48 }}>
              Questions fréquentes
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {faqs.map((faq, i) => (
                <div key={i} style={{ background: C.white, borderRadius: 12, border: `1px solid ${C.gray200}`,
                  overflow: "hidden" }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: "none", border: "none", padding: "18px 24px",
                      display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer",
                      textAlign: "left" }}>
                    <span style={{ color: C.gray800, fontSize: 15, fontWeight: 500 }}>{faq.q}</span>
                    <ChevronDown size={18} color={C.gray400}
                      style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s",
                        flexShrink: 0, marginLeft: 16 }} />
                  </button>
                  <div style={{ maxHeight: openFaq === i ? 300 : 0, overflow: "hidden", transition: "max-height 0.3s ease" }}>
                    <p style={{ padding: "0 24px 18px", color: C.gray500, fontSize: 14, lineHeight: 1.7 }}>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════
// PAGE: CONTACT
// ═══════════════════════════════════════
function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      {/* Hero */}
      <section style={{ background: C.gradientDark, paddingTop: 120, paddingBottom: 80 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <FadeIn>
            <h1 style={{ color: C.white, fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 16 }}>
              Demander une démo
            </h1>
            <p style={{ color: C.gray400, fontSize: 18, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
              Notre équipe vous présentera My Legal Copilot en 30 minutes et répondra à toutes vos questions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form + Info */}
      <section style={{ background: C.white, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <FadeIn>
            {submitted ? (
              <div style={{ textAlign: "center", padding: 48 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#D1FAE5",
                  display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                  <CheckCircle size={32} color="#059669" />
                </div>
                <h3 style={{ color: C.gray800, fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Demande envoyée !</h3>
                <p style={{ color: C.gray500, fontSize: 16, lineHeight: 1.7 }}>
                  Merci pour votre intérêt. Notre équipe vous recontactera sous 24h pour organiser votre démo personnalisée.
                </p>
              </div>
            ) : (
              <div>
                <h3 style={{ color: C.gray800, fontSize: 24, fontWeight: 700, marginBottom: 32 }}>Vos coordonnées</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {[
                    { label: "Prénom & Nom", placeholder: "Jean Dupont", type: "text" },
                    { label: "Email professionnel", placeholder: "jean@votrefonds.com", type: "email" },
                    { label: "Société", placeholder: "Nom de votre organisation", type: "text" },
                    { label: "Fonction", placeholder: "Directeur Juridique, Associate, ...", type: "text" },
                  ].map(field => (
                    <div key={field.label}>
                      <label style={{ display: "block", color: C.gray600, fontSize: 14, fontWeight: 500, marginBottom: 6 }}>
                        {field.label}
                      </label>
                      <input type={field.type} placeholder={field.placeholder}
                        style={{ width: "100%", padding: "12px 16px", borderRadius: 10,
                          border: `1px solid ${C.gray200}`, fontSize: 15, color: C.gray800,
                          outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" }}
                        onFocus={e => e.target.style.borderColor = C.accent}
                        onBlur={e => e.target.style.borderColor = C.gray200} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: "block", color: C.gray600, fontSize: 14, fontWeight: 500, marginBottom: 6 }}>
                      Message (optionnel)
                    </label>
                    <textarea placeholder="Décrivez brièvement votre besoin..."
                      rows={4}
                      style={{ width: "100%", padding: "12px 16px", borderRadius: 10,
                        border: `1px solid ${C.gray200}`, fontSize: 15, color: C.gray800,
                        outline: "none", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }}
                      onFocus={e => e.target.style.borderColor = C.accent}
                      onBlur={e => e.target.style.borderColor = C.gray200} />
                  </div>
                  <button onClick={() => setSubmitted(true)}
                    style={{ width: "100%", padding: "14px 0", borderRadius: 10, background: C.accent,
                      color: "#fff", border: "none", fontSize: 16, fontWeight: 600, cursor: "pointer",
                      transition: "all 0.2s" }}
                    onMouseEnter={e => e.target.style.background = C.accentLight}
                    onMouseLeave={e => e.target.style.background = C.accent}>
                    Envoyer ma demande
                  </button>
                </div>
              </div>
            )}
          </FadeIn>
          <FadeIn delay={0.2}>
            <div>
              <h3 style={{ color: C.gray800, fontSize: 24, fontWeight: 700, marginBottom: 32 }}>Nous contacter</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { icon: <Mail size={20} />, label: "Email", value: "contact@mylegalcopilot.com" },
                  { icon: <Phone size={20} />, label: "Téléphone", value: "+33 1 42 00 00 00" },
                  { icon: <MapPin size={20} />, label: "Bureau", value: "Paris, France" },
                ].map(info => (
                  <div key={info.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(59,130,246,0.08)",
                      display: "flex", alignItems: "center", justifyContent: "center", color: C.accent, flexShrink: 0 }}>
                      {info.icon}
                    </div>
                    <div>
                      <p style={{ color: C.gray500, fontSize: 13, marginBottom: 2 }}>{info.label}</p>
                      <p style={{ color: C.gray800, fontSize: 15, fontWeight: 500 }}>{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* What to expect */}
              <div style={{ marginTop: 40, padding: 28, background: C.gray50, borderRadius: 14, border: `1px solid ${C.gray200}` }}>
                <h4 style={{ color: C.gray800, fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                  Que se passe-t-il ensuite ?
                </h4>
                {[
                  { step: "1", text: "Notre équipe vous recontacte sous 24h" },
                  { step: "2", text: "Démo personnalisée de 30 min sur vos cas d'usage" },
                  { step: "3", text: "POC de 2 semaines sur vos propres documents" },
                ].map(s => (
                  <div key={s.step} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.accent,
                      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{s.step}</div>
                    <span style={{ color: C.gray600, fontSize: 14 }}>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', sans-serif",
      WebkitFontSmoothing: "antialiased", color: C.gray800 }}>
      <NavBar page={page} setPage={setPage} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "products" && <ProductsPage setPage={setPage} />}
      {page === "pricing" && <PricingPage setPage={setPage} />}
      {page === "contact" && <ContactPage />}
      <Footer setPage={setPage} />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${C.accent}33; }
        input::placeholder, textarea::placeholder { color: ${C.gray400}; }
        @media (max-width: 900px) {
          section > div { grid-template-columns: 1fr !important; }
          h1 { font-size: 36px !important; }
          h2 { font-size: 28px !important; }
        }
      `}</style>
    </div>
  );
}
