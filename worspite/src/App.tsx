import React, { useState, useEffect, useRef } from "react";

/* ============================================================================
   WORSPITE GOURMET — Doces Gourmet em Guarulhos
   Single-file React + TypeScript landing page.
   Paleta: laranja/âmbar + azul-marinho + creme. Mascote: Mike (gato chef).
   Sem dependências externas além do React.
   ========================================================================== */

/* ----------------------------- Tipos ------------------------------------- */
interface Categoria {
  id: string;
  nome: string;
  desc: string;
  emoji: string;
  cor: string;
}

interface Valor {
  titulo: string;
  texto: string;
  icone: React.ReactNode;
}

interface GalleryItem {
  legenda: string;
  fundo: string;
  emoji: string;
}

/* --------------------------- Dados do site ------------------------------- */
const CATEGORIAS: Categoria[] = [
  {
    id: "doces-finos",
    nome: "Doces Finos",
    desc: "Pequenas joias para celebrar momentos especiais.",
    emoji: "🍒",
    cor: "#C0392B",
  },
  {
    id: "brigadeiros",
    nome: "Brigadeiros",
    desc: "O clássico que nunca falha, no ponto perfeito.",
    emoji: "🍫",
    cor: "#5C3A21",
  },
  {
    id: "cookies",
    nome: "Cookies",
    desc: "Crocantes por fora, macios por dentro, recheados de carinho.",
    emoji: "🍪",
    cor: "#A9712B",
  },
  {
    id: "pascoa",
    nome: "Páscoa",
    desc: "Ovos e bombons artesanais para a data mais doce do ano.",
    emoji: "🐰",
    cor: "#7A4FBF",
  },
  {
    id: "natal",
    nome: "Natal",
    desc: "Presentes e lembranças que aquecem o coração.",
    emoji: "🎄",
    cor: "#2E7D4F",
  },
  {
    id: "club",
    nome: "Our Club",
    desc: "Assinatura mensal com novidades exclusivas do Mike.",
    emoji: "💙",
    cor: "#1B3A6B",
  },
];

const VALORES: Valor[] = [
  {
    titulo: "Sabor",
    texto:
      "Ingredientes selecionados e receitas artesanais que conquistam no primeiro pedacinho.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a7 7 0 0 0-7 7c0 3 2 5 2 8a5 5 0 0 0 10 0c0-3 2-5 2-8a7 7 0 0 0-7-7Z" />
        <path d="M9 9h.01M15 9h.01M9.5 14a3 3 0 0 0 5 0" />
      </svg>
    ),
  },
  {
    titulo: "Emoção",
    texto:
      "Cada doce é feito pra arrancar um sorriso e transformar o dia de alguém.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 14c1.5-1.5 3-3.2 3-5.5A4.5 4.5 0 0 0 12 5.5 4.5 4.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    titulo: "Memória",
    texto:
      "Sabores que viram lembrança e ficam guardados no coração pra sempre.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 8v4l3 2" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

const GALERIA: GalleryItem[] = [
  {
    legenda: "Celebra! doces finos",
    fundo: "linear-gradient(150deg,#FFB02E,#FF8A00)",
    emoji: "🍒",
  },
  {
    legenda: "Brigadeiros gourmet",
    fundo: "linear-gradient(150deg,#6B4424,#3E2616)",
    emoji: "🍫",
  },
  {
    legenda: "Momentos celebrados",
    fundo: "linear-gradient(150deg,#FFA51F,#E07B00)",
    emoji: "💛",
  },
  {
    legenda: "Feliz Dia das Mães",
    fundo: "linear-gradient(150deg,#FF9A7A,#F4685A)",
    emoji: "🌸",
  },
  {
    legenda: "Cookies da casa",
    fundo: "linear-gradient(150deg,#D79A4C,#A9712B)",
    emoji: "🍪",
  },
  {
    legenda: "Mike te espera 💙",
    fundo: "linear-gradient(150deg,#2E6FB0,#16335E)",
    emoji: "🐱",
  },
];

/* --------------------------- Mascote Mike -------------------------------- */
const Mike: React.FC<{ size?: number; className?: string }> = ({
  size = 220,
  className,
}) => (
  <svg
    viewBox="0 0 200 220"
    width={size}
    height={(size * 220) / 200}
    className={className}
    aria-label="Mike, o gato mascote da Worspite Gourmet"
  >
    {/* Chapéu de chef */}
    <g>
      <ellipse cx="100" cy="34" rx="42" ry="16" fill="#FFFFFF" />
      <circle cx="72" cy="26" r="17" fill="#FFFFFF" />
      <circle cx="100" cy="20" r="20" fill="#FFFFFF" />
      <circle cx="128" cy="26" r="17" fill="#FFFFFF" />
      <rect x="62" y="30" width="76" height="16" rx="8" fill="#F2F2F2" />
      <rect x="62" y="42" width="76" height="9" rx="4" fill="#16335E" />
    </g>
    {/* Orelhas */}
    <path d="M58 70 L52 44 L82 60 Z" fill="#2E6FB0" />
    <path d="M142 70 L148 44 L118 60 Z" fill="#2E6FB0" />
    <path d="M62 64 L60 52 L74 60 Z" fill="#BFE0FF" />
    <path d="M138 64 L140 52 L126 60 Z" fill="#BFE0FF" />
    {/* Cabeça */}
    <circle cx="100" cy="92" r="46" fill="#2E6FB0" />
    <ellipse cx="100" cy="104" rx="30" ry="26" fill="#EAF5FF" />
    {/* Olhos */}
    <circle cx="84" cy="86" r="9" fill="#16335E" />
    <circle cx="116" cy="86" r="9" fill="#16335E" />
    <circle cx="87" cy="83" r="3" fill="#FFFFFF" />
    <circle cx="119" cy="83" r="3" fill="#FFFFFF" />
    {/* Focinho */}
    <path d="M96 98 h8 l-4 5 Z" fill="#16335E" />
    <path
      d="M100 103 v5 M100 108 c-4 0 -6 -2 -8 -3 M100 108 c4 0 6 -2 8 -3"
      stroke="#16335E"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    {/* Bochechas */}
    <circle cx="74" cy="100" r="6" fill="#FFB6A6" opacity="0.7" />
    <circle cx="126" cy="100" r="6" fill="#FFB6A6" opacity="0.7" />
    {/* Bigodes */}
    <g stroke="#16335E" strokeWidth="1.6" strokeLinecap="round">
      <line x1="66" y1="100" x2="48" y2="96" />
      <line x1="66" y1="105" x2="48" y2="106" />
      <line x1="134" y1="100" x2="152" y2="96" />
      <line x1="134" y1="105" x2="152" y2="106" />
    </g>
    {/* Corpo */}
    <path d="M68 130 q32 26 64 0 v40 q-32 18 -64 0 Z" fill="#2E6FB0" />
    <ellipse cx="100" cy="160" rx="22" ry="26" fill="#EAF5FF" />
    {/* Patinhas abertas */}
    <ellipse
      cx="58"
      cy="150"
      rx="12"
      ry="9"
      fill="#2E6FB0"
      transform="rotate(-25 58 150)"
    />
    <ellipse
      cx="142"
      cy="150"
      rx="12"
      ry="9"
      fill="#2E6FB0"
      transform="rotate(25 142 150)"
    />
  </svg>
);

/* ------------------------ Hook reveal on scroll -------------------------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.18 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(34px)",
        transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------- Logo ------------------------------------ */
const Logo: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <Mike size={44} />
    <div style={{ lineHeight: 1 }}>
      <div
        style={{
          fontFamily: "Fraunces, serif",
          fontWeight: 800,
          fontSize: 19,
          color: "var(--navy)",
          letterSpacing: "-.01em",
        }}
      >
        Worspite
      </div>
      <div
        style={{
          fontFamily: "Nunito, sans-serif",
          fontWeight: 800,
          fontSize: 11,
          letterSpacing: ".32em",
          color: "var(--amber-700)",
          textTransform: "uppercase",
        }}
      >
        Gourmet
      </div>
    </div>
  </div>
);

/* ------------------------------- App ------------------------------------- */
const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const IG = "https://www.instagram.com/worspitegourmet/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { label: "A marca", href: "#sobre" },
    { label: "Sabores", href: "#sabores" },
    { label: "Mike", href: "#mike" },
    { label: "Galeria", href: "#galeria" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <div
      style={{
        background: "var(--cream)",
        color: "var(--navy)",
        fontFamily: "Nunito, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* ---- Estilos globais, fontes e animações ---- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..900&family=Nunito:wght@400;600;700;800;900&family=Caveat:wght@600;700&display=swap');
        :root{
          --amber:#FFA51F; --amber-700:#D97A00; --amber-soft:#FFD79B;
          --navy:#16335E; --navy-2:#1B3A6B; --sky:#2E6FB0;
          --cream:#FFF6E9; --cream-2:#FDEBCE; --choco:#5C3A21; --cherry:#C0392B;
        }
        *{box-sizing:border-box;margin:0;padding:0}
        html,body,#root{width:100%;min-height:100%;margin:0;padding:0;max-width:none;background:var(--cream)}
        body{display:block;place-items:initial;text-align:left}
        html{scroll-behavior:smooth}
        a{text-decoration:none;color:inherit}
        ::selection{background:var(--amber);color:var(--navy)}
        @keyframes float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-16px) rotate(-2deg)}}
        @keyframes spinSlow{from{transform:rotate(0)}to{transform:rotate(360deg)}}
        @keyframes wiggle{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .btn{cursor:pointer;border:none;font-family:Nunito,sans-serif;font-weight:800;transition:transform .2s ease, box-shadow .2s ease, background .2s ease}
        .btn:hover{transform:translateY(-3px)}
        .card{transition:transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s ease}
        .card:hover{transform:translateY(-10px)}
        .navlink{position:relative;font-weight:700;padding:4px 0}
        .navlink::after{content:'';position:absolute;left:0;bottom:-2px;width:0;height:2px;background:var(--amber);transition:width .25s ease}
        .navlink:hover::after{width:100%}
        .gal:hover .gal-ov{opacity:1}
        .gal:hover .gal-emoji{transform:scale(1.15) rotate(-6deg)}
      `}</style>

      {/* ============================= HEADER ============================= */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? "12px 0" : "20px 0",
          background: scrolled ? "rgba(255,246,233,.88)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(22,51,94,.08)"
            : "1px solid transparent",
          transition: "all .3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Logo />
          <nav
            style={{ display: "flex", gap: 30, alignItems: "center" }}
            className="desktop-nav"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="navlink"
                style={{ fontSize: 15 }}
              >
                {n.label}
              </a>
            ))}
            <a href={IG} target="_blank" rel="noreferrer">
              <button
                className="btn"
                style={{
                  background: "var(--navy)",
                  color: "#fff",
                  padding: "11px 20px",
                  borderRadius: 999,
                  fontSize: 14,
                  boxShadow: "0 8px 20px rgba(22,51,94,.25)",
                }}
              >
                Peça pelo Insta
              </button>
            </a>
          </nav>
          <button
            className="btn mobile-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            style={{
              display: "none",
              background: "var(--navy)",
              color: "#fff",
              width: 44,
              height: 44,
              borderRadius: 12,
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div
            style={{
              background: "var(--cream)",
              borderTop: "1px solid rgba(22,51,94,.08)",
              padding: "14px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
            className="mobile-menu"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                style={{ fontWeight: 700, fontSize: 17 }}
              >
                {n.label}
              </a>
            ))}
            <a
              href={IG}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              style={{ fontWeight: 800, color: "var(--amber-700)" }}
            >
              Peça pelo Instagram →
            </a>
          </div>
        )}
      </header>

      {/* ============================== HERO ============================== */}
      <section
        style={{
          position: "relative",
          paddingTop: 150,
          paddingBottom: 90,
          background:
            "radial-gradient(120% 100% at 80% 0%, #FFC04D 0%, var(--amber) 42%, #F08A00 100%)",
          overflow: "hidden",
        }}
      >
        {/* manchas decorativas */}
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -60,
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: "rgba(255,255,255,.18)",
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            right: -40,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "rgba(22,51,94,.10)",
            filter: "blur(6px)",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 120,
            right: "16%",
            fontSize: 40,
            animation: "float 6s ease-in-out infinite",
          }}
        >
          🍪
        </span>
        <span
          style={{
            position: "absolute",
            bottom: 120,
            left: "10%",
            fontSize: 34,
            animation: "float 7s ease-in-out infinite .5s",
          }}
        >
          🍫
        </span>
        <span
          style={{
            position: "absolute",
            top: 200,
            left: "44%",
            fontSize: 26,
            animation: "float 5s ease-in-out infinite .8s",
          }}
        >
          🍒
        </span>

        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 24px",
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1.15fr .85fr",
            gap: 40,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          <div>
            <Reveal>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--navy)",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 13,
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  padding: "8px 16px",
                  borderRadius: 999,
                }}
              >
                🐱 Doces Gourmet • Guarulhos
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1
                style={{
                  fontFamily: "Fraunces, serif",
                  fontWeight: 900,
                  color: "var(--navy)",
                  fontSize: "clamp(40px, 6.4vw, 78px)",
                  lineHeight: 0.98,
                  margin: "22px 0 0",
                  letterSpacing: "-.02em",
                }}
              >
                Onde o doce
                <br />
                encontra o{" "}
                <span
                  style={{
                    position: "relative",
                    fontStyle: "italic",
                    color: "#fff",
                  }}
                >
                  sorriso
                  <svg
                    viewBox="0 0 200 18"
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: -8,
                      width: "100%",
                      height: 16,
                    }}
                  >
                    <path
                      d="M2 12 C50 2, 150 2, 198 10"
                      stroke="#16335E"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p
                style={{
                  fontSize: 19,
                  lineHeight: 1.55,
                  color: "var(--navy)",
                  maxWidth: 480,
                  marginTop: 26,
                  fontWeight: 600,
                }}
              >
                Cookies &amp; doces com personalidade. Sabor, emoção e memória
                em cada mordida — feitos à mão pra deixar o seu momento mais
                doce.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  marginTop: 34,
                  flexWrap: "wrap",
                }}
              >
                <a href="#sabores">
                  <button
                    className="btn"
                    style={{
                      background: "var(--navy)",
                      color: "#fff",
                      padding: "16px 30px",
                      borderRadius: 14,
                      fontSize: 16,
                      boxShadow: "0 14px 30px rgba(22,51,94,.3)",
                    }}
                  >
                    Ver nossos doces 🍰
                  </button>
                </a>
                <a href={IG} target="_blank" rel="noreferrer">
                  <button
                    className="btn"
                    style={{
                      background: "#fff",
                      color: "var(--navy)",
                      padding: "16px 30px",
                      borderRadius: 14,
                      fontSize: 16,
                      boxShadow: "0 8px 20px rgba(0,0,0,.08)",
                    }}
                  >
                    @worspitegourmet
                  </button>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={250}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  inset: -18,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,.35)",
                  filter: "blur(4px)",
                }}
              />
              <div
                style={{
                  position: "relative",
                  width: 340,
                  height: 340,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,.55)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  boxShadow: "0 30px 60px rgba(22,51,94,.25)",
                  border: "6px solid #fff",
                }}
                className="hero-mike"
              >
                <div
                  style={{
                    animation: "float 5s ease-in-out infinite",
                    paddingBottom: 6,
                  }}
                >
                  <Mike size={250} />
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 6,
                  right: -6,
                  background: "#fff",
                  borderRadius: 16,
                  padding: "10px 16px",
                  boxShadow: "0 10px 24px rgba(22,51,94,.2)",
                  transform: "rotate(4deg)",
                }}
              >
                <span
                  style={{
                    fontFamily: "Caveat, cursive",
                    fontSize: 26,
                    color: "var(--navy)",
                    fontWeight: 700,
                  }}
                >
                  Oi, eu sou o Mike! 💙
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= FAIXA MARQUEE ============================ */}
      <div
        style={{
          background: "var(--navy)",
          color: "#fff",
          padding: "14px 0",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            gap: 0,
            animation: "marquee 22s linear infinite",
          }}
        >
          {[0, 1].map((dup) => (
            <span key={dup} style={{ display: "inline-flex" }}>
              {[
                "Doces Finos",
                "Brigadeiros",
                "Cookies",
                "Páscoa",
                "Natal",
                "Our Club",
                "Feito à mão",
                "Guarulhos · SP",
              ].map((t, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    fontFamily: "Fraunces, serif",
                    fontWeight: 700,
                    fontSize: 18,
                    padding: "0 28px",
                  }}
                >
                  {t}
                  <span style={{ color: "var(--amber)", marginLeft: 28 }}>
                    ✦
                  </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ============================== SOBRE ============================= */}
      <section
        id="sobre"
        style={{ padding: "96px 0", background: "var(--cream)" }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 24px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 56,
            alignItems: "center",
          }}
          className="two-col"
        >
          <Reveal>
            <div
              style={{
                position: "relative",
                borderRadius: 28,
                overflow: "hidden",
                background: "linear-gradient(150deg,#FFB02E,#E07B00)",
                height: 420,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 30px 60px rgba(216,122,0,.25)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(255,255,255,.25), transparent 50%)",
                }}
              />
              <div
                style={{
                  fontSize: 130,
                  animation: "wiggle 4s ease-in-out infinite",
                }}
              >
                🍫
              </div>
              <span
                style={{
                  position: "absolute",
                  top: 28,
                  left: 28,
                  fontSize: 44,
                  animation: "float 5s ease-in-out infinite",
                }}
              >
                🍪
              </span>
              <span
                style={{
                  position: "absolute",
                  bottom: 34,
                  right: 34,
                  fontSize: 40,
                  animation: "float 6s ease-in-out infinite .4s",
                }}
              >
                🍒
              </span>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span
                style={{
                  fontFamily: "Caveat, cursive",
                  fontSize: 30,
                  color: "var(--amber-700)",
                  fontWeight: 700,
                }}
              >
                A nossa história
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                style={{
                  fontFamily: "Fraunces, serif",
                  fontSize: "clamp(30px,4vw,46px)",
                  fontWeight: 800,
                  lineHeight: 1.05,
                  margin: "8px 0 18px",
                  letterSpacing: "-.02em",
                }}
              >
                Doces que viram lembrança
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p
                style={{
                  fontSize: 18,
                  lineHeight: 1.7,
                  color: "#3a4a63",
                  fontWeight: 500,
                }}
              >
                Na Worspite Gourmet, a gente acredita que um doce é mais do que
                sabor — é afeto. Cada cookie, cada brigadeiro e cada doce fino é
                preparado com capricho artesanal pra transformar dias comuns em
                memórias especiais.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p
                style={{
                  fontSize: 18,
                  lineHeight: 1.7,
                  color: "#3a4a63",
                  marginTop: 16,
                  fontWeight: 500,
                }}
              >
                Aqui, quem te recebe de patinha aberta é o{" "}
                <strong style={{ color: "var(--sky)" }}>Mike</strong>, nosso
                gato chef. Ele cuida de cada detalhe pra que o seu pedido chegue
                cheio de personalidade.
              </p>
            </Reveal>
            <Reveal delay={400}>
              <div style={{ display: "flex", gap: 36, marginTop: 32 }}>
                {[
                  ["100%", "Artesanal"],
                  ["6", "Coleções"],
                  ["∞", "Sorrisos"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <div
                      style={{
                        fontFamily: "Fraunces, serif",
                        fontWeight: 900,
                        fontSize: 38,
                        color: "var(--amber-700)",
                      }}
                    >
                      {n}
                    </div>
                    <div
                      style={{
                        fontWeight: 700,
                        color: "var(--navy)",
                        fontSize: 14,
                        textTransform: "uppercase",
                        letterSpacing: ".06em",
                      }}
                    >
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================= SABORES =========================== */}
      <section
        id="sabores"
        style={{
          padding: "96px 0",
          background: "linear-gradient(180deg,#FDEBCE,#FFF6E9)",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
            <span
              style={{
                fontFamily: "Caveat, cursive",
                fontSize: 30,
                color: "var(--amber-700)",
                fontWeight: 700,
              }}
            >
              Nossas coleções
            </span>
            <h2
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(32px,4.4vw,52px)",
                fontWeight: 800,
                letterSpacing: "-.02em",
                marginTop: 4,
              }}
            >
              Um sabor pra cada momento
            </h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 24,
            }}
            className="cards-grid"
          >
            {CATEGORIAS.map((c, i) => (
              <Reveal key={c.id} delay={i * 80}>
                <article
                  className="card"
                  style={{
                    background: "#fff",
                    borderRadius: 24,
                    padding: 28,
                    height: "100%",
                    boxShadow: "0 10px 30px rgba(22,51,94,.07)",
                    border: "1px solid rgba(22,51,94,.05)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -30,
                      right: -30,
                      width: 110,
                      height: 110,
                      borderRadius: "50%",
                      background: c.cor,
                      opacity: 0.1,
                    }}
                  />
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      background: c.cor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 32,
                      boxShadow: `0 10px 20px ${c.cor}40`,
                    }}
                  >
                    {c.emoji}
                  </div>
                  <h3
                    style={{
                      fontFamily: "Fraunces, serif",
                      fontSize: 24,
                      fontWeight: 800,
                      margin: "20px 0 8px",
                    }}
                  >
                    {c.nome}
                  </h3>
                  <p
                    style={{
                      color: "#52617a",
                      lineHeight: 1.6,
                      fontWeight: 500,
                      fontSize: 15.5,
                    }}
                  >
                    {c.desc}
                  </p>
                  <a
                    href={IG}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 18,
                      fontWeight: 800,
                      color: c.cor,
                    }}
                  >
                    Quero esse →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== MIKE ============================= */}
      <section
        id="mike"
        style={{
          padding: "96px 0",
          background:
            "radial-gradient(120% 120% at 50% 0%, #1B3A6B 0%, #0E2547 100%)",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 40,
            left: "8%",
            fontSize: 30,
            opacity: 0.3,
          }}
        >
          ✦
        </span>
        <span
          style={{
            position: "absolute",
            bottom: 60,
            right: "12%",
            fontSize: 24,
            opacity: 0.3,
          }}
        >
          ✦
        </span>
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            padding: "0 24px",
            display: "grid",
            gridTemplateColumns: ".8fr 1fr",
            gap: 50,
            alignItems: "center",
          }}
          className="two-col"
        >
          <Reveal style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ animation: "float 6s ease-in-out infinite" }}>
              <Mike size={260} />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span
                style={{
                  fontFamily: "Caveat, cursive",
                  fontSize: 32,
                  color: "var(--amber)",
                  fontWeight: 700,
                }}
              >
                Prazer, sou o Mike
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                style={{
                  fontFamily: "Fraunces, serif",
                  fontSize: "clamp(30px,4vw,48px)",
                  fontWeight: 800,
                  lineHeight: 1.05,
                  margin: "8px 0 18px",
                  letterSpacing: "-.02em",
                }}
              >
                Te recebo de
                <br />
                patinha aberta 🐾
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p
                style={{
                  fontSize: 18,
                  lineHeight: 1.7,
                  color: "#cdd9ec",
                  fontWeight: 500,
                }}
              >
                Sou o gato chef da Worspite e o anfitrião mais doce de
                Guarulhos. Cuido de cada coleção com muito carinho — da Páscoa
                ao Natal — e adoro ver a sua cara de feliz quando o pedido
                chega. Bora celebrar?
              </p>
            </Reveal>
            <Reveal delay={300}>
              <a href={IG} target="_blank" rel="noreferrer">
                <button
                  className="btn"
                  style={{
                    marginTop: 28,
                    background: "var(--amber)",
                    color: "var(--navy)",
                    padding: "16px 30px",
                    borderRadius: 14,
                    fontSize: 16,
                    boxShadow: "0 14px 30px rgba(255,165,31,.3)",
                  }}
                >
                  Fazer um pedido 💙
                </button>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ VALORES ============================ */}
      <section style={{ padding: "96px 0", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 50 }}>
            <h2
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(30px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-.02em",
              }}
            >
              Sabor · Emoção · Memória
            </h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 24,
            }}
            className="cards-grid"
          >
            {VALORES.map((v, i) => (
              <Reveal key={v.titulo} delay={i * 100}>
                <div
                  className="card"
                  style={{
                    background: "#fff",
                    borderRadius: 24,
                    padding: 34,
                    textAlign: "center",
                    boxShadow: "0 10px 30px rgba(22,51,94,.07)",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      width: 70,
                      height: 70,
                      margin: "0 auto",
                      borderRadius: 20,
                      background: "linear-gradient(150deg,#FFB02E,#E07B00)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      boxShadow: "0 12px 24px rgba(216,122,0,.3)",
                    }}
                  >
                    {v.icone}
                  </div>
                  <h3
                    style={{
                      fontFamily: "Fraunces, serif",
                      fontSize: 26,
                      fontWeight: 800,
                      margin: "20px 0 10px",
                    }}
                  >
                    {v.titulo}
                  </h3>
                  <p
                    style={{
                      color: "#52617a",
                      lineHeight: 1.65,
                      fontWeight: 500,
                    }}
                  >
                    {v.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ GALERIA ============================ */}
      <section
        id="galeria"
        style={{
          padding: "96px 0",
          background: "linear-gradient(180deg,#FFF6E9,#FDEBCE)",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 50 }}>
            <span
              style={{
                fontFamily: "Caveat, cursive",
                fontSize: 30,
                color: "var(--amber-700)",
                fontWeight: 700,
              }}
            >
              Direto do nosso feed
            </span>
            <h2
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(30px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-.02em",
                marginTop: 4,
              }}
            >
              Momentos pra celebrar
            </h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 16,
            }}
            className="gallery-grid"
          >
            {GALERIA.map((g, i) => (
              <Reveal key={i} delay={i * 70}>
                <a
                  href={IG}
                  target="_blank"
                  rel="noreferrer"
                  className="gal"
                  style={{
                    position: "relative",
                    display: "block",
                    aspectRatio: "1",
                    borderRadius: 20,
                    overflow: "hidden",
                    background: g.fundo,
                    boxShadow: "0 12px 28px rgba(22,51,94,.1)",
                  }}
                >
                  <span
                    className="gal-emoji"
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 80,
                      transition: "transform .4s ease",
                    }}
                  >
                    {g.emoji}
                  </span>
                  <span
                    className="gal-ov"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(0deg,rgba(22,51,94,.78),transparent 60%)",
                      opacity: 0,
                      transition: "opacity .3s ease",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: 18,
                    }}
                  >
                    <span
                      style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}
                    >
                      {g.legenda}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ textAlign: "center", marginTop: 44 }}>
            <a href={IG} target="_blank" rel="noreferrer">
              <button
                className="btn"
                style={{
                  background: "var(--navy)",
                  color: "#fff",
                  padding: "16px 34px",
                  borderRadius: 14,
                  fontSize: 16,
                  boxShadow: "0 14px 30px rgba(22,51,94,.25)",
                }}
              >
                Seguir @worspitegourmet
              </button>
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============================= CTA / CONTATO ===================== */}
      <section
        id="contato"
        style={{
          padding: "96px 0",
          background:
            "radial-gradient(120% 100% at 50% 0%, #FFC04D, var(--amber) 55%, #F08A00)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 50,
            left: "12%",
            fontSize: 40,
            animation: "float 6s ease-in-out infinite",
            opacity: 0.6,
          }}
        >
          🍒
        </span>
        <span
          style={{
            position: "absolute",
            bottom: 50,
            right: "10%",
            fontSize: 44,
            animation: "float 7s ease-in-out infinite .5s",
            opacity: 0.6,
          }}
        >
          🍪
        </span>
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
            position: "relative",
          }}
        >
          <Reveal
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 8,
            }}
          >
            <Mike size={120} />
          </Reveal>
          <Reveal delay={100}>
            <h2
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(32px,5vw,56px)",
                fontWeight: 900,
                color: "var(--navy)",
                lineHeight: 1.02,
                letterSpacing: "-.02em",
              }}
            >
              Bora deixar o seu dia mais doce?
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p
              style={{
                fontSize: 19,
                color: "var(--navy)",
                fontWeight: 600,
                marginTop: 16,
              }}
            >
              Faça seu pedido pelo Instagram. O Mike já está separando o melhor
              pra você. 💙
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div
              style={{
                display: "flex",
                gap: 14,
                justifyContent: "center",
                marginTop: 30,
                flexWrap: "wrap",
              }}
            >
              <a href={IG} target="_blank" rel="noreferrer">
                <button
                  className="btn"
                  style={{
                    background: "var(--navy)",
                    color: "#fff",
                    padding: "17px 34px",
                    borderRadius: 14,
                    fontSize: 17,
                    boxShadow: "0 16px 34px rgba(22,51,94,.3)",
                  }}
                >
                  📩 Pedir no Instagram
                </button>
              </a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer">
                <button
                  className="btn"
                  style={{
                    background: "#fff",
                    color: "var(--navy)",
                    padding: "17px 34px",
                    borderRadius: 14,
                    fontSize: 17,
                    boxShadow: "0 10px 24px rgba(0,0,0,.08)",
                  }}
                >
                  💬 Falar no WhatsApp
                </button>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================== FOOTER =========================== */}
      <footer
        style={{
          background: "var(--navy)",
          color: "#cdd9ec",
          padding: "56px 0 28px",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.6fr 1fr 1fr",
              gap: 40,
            }}
            className="footer-grid"
          >
            <div>
              <div
                style={{
                  filter: "brightness(0) invert(1)",
                  display: "inline-block",
                }}
              >
                <Logo />
              </div>
              <p
                style={{
                  marginTop: 16,
                  lineHeight: 1.65,
                  maxWidth: 320,
                  fontWeight: 500,
                }}
              >
                Cookies &amp; doces gourmet com personalidade. Onde o doce
                encontra o sorriso. 🐱💙
              </p>
            </div>
            <div>
              <h4
                style={{
                  color: "#fff",
                  fontFamily: "Fraunces, serif",
                  fontSize: 18,
                  marginBottom: 14,
                }}
              >
                Coleções
              </h4>
              {CATEGORIAS.map((c) => (
                <a
                  key={c.id}
                  href="#sabores"
                  style={{
                    display: "block",
                    padding: "5px 0",
                    fontWeight: 600,
                  }}
                >
                  {c.nome}
                </a>
              ))}
            </div>
            <div>
              <h4
                style={{
                  color: "#fff",
                  fontFamily: "Fraunces, serif",
                  fontSize: 18,
                  marginBottom: 14,
                }}
              >
                Fale com a gente
              </h4>
              <a
                href={IG}
                target="_blank"
                rel="noreferrer"
                style={{ display: "block", padding: "5px 0", fontWeight: 600 }}
              >
                📷 @worspitegourmet
              </a>
              <span
                style={{ display: "block", padding: "5px 0", fontWeight: 600 }}
              >
                📍 Guarulhos · SP
              </span>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                style={{ display: "block", padding: "5px 0", fontWeight: 600 }}
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,.12)",
              marginTop: 36,
              paddingTop: 22,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              fontSize: 14,
            }}
          >
            <span>
              © {new Date().getFullYear()} Worspite Gourmet. Feito com carinho.
            </span>
            <span>Onde o doce encontra o sorriso ✨</span>
          </div>
        </div>
      </footer>

      {/* ---- Responsivo ---- */}
      <style>{`
        @media (max-width: 900px){
          .desktop-nav{display:none !important}
          .mobile-toggle{display:flex !important}
          .hero-grid{grid-template-columns:1fr !important}
          .hero-mike{width:280px !important;height:280px !important}
          .two-col{grid-template-columns:1fr !important}
          .cards-grid{grid-template-columns:1fr 1fr !important}
          .footer-grid{grid-template-columns:1fr !important}
        }
        @media (max-width: 600px){
          .cards-grid{grid-template-columns:1fr !important}
          .gallery-grid{grid-template-columns:1fr 1fr !important}
        }
      `}</style>
    </div>
  );
};

export default App;
