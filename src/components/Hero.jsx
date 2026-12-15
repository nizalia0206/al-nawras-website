import { tx } from "../i18n/tx";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Counter from "./Counter";
import TopBar from "./TopBar";
import { useLanguage } from "../context/LanguageContext";
import useHeroSlides from "../hooks/useHeroSlides";
import { useSiteSettings } from "../context/SiteSettingsContext";
import {
  IconArrow,
  IconFlame,
  IconPump,
  IconDetector,
  IconBattery,
  IconELV,
  IconSmoke,
} from "./Icons";
import fireFightingEnv from "../assets/hero/fire-fighting-env.png";
import fireAlarmEnv from "../assets/hero/fire-alarm-env.png";
import emergencyLightEnv from "../assets/hero/emergency-light-env.png";
import elvCctv from "../assets/hero/elv-cctv.jpg";
import smokeFan from "../assets/hero/smoke-fan.jpg";
import thinkNawras from "../assets/hero/think-nawras.jpg";
import candle from "../assets/hero/candle.png";

const AUTOPLAY_MS = 5500;

// slide 0 is the brand intro — no product image / float animation.
// slides 1+ are the product categories, each shown full-bleed across the whole slide,
// and the carousel advances automatically, exactly like it did before.
function useCategories(t) {
  return [
    {
      intro: true,
      key: "intro",
      icon: IconFlame,
      image: thinkNawras,
      imagePosition: "68% center",
      label: t("hero.eyebrowIntro"),
      tabLabel: t("hero.tabIntro"),
    },
    {
      icon: IconPump,
      key: "fire-fighting",
      label: t("nav.systems_fire"),
      to: "/systems/fire-fighting",
      image: fireFightingEnv,
      imagePosition: "center 78%",
    },
    {
      icon: IconDetector,
      key: "fire-alarm",
      label: t("nav.systems_alarm"),
      to: "/systems/fire-alarm",
      image: fireAlarmEnv,
      imagePosition: "center 22%",
    },
    {
      icon: IconBattery,
      key: "emergency-lighting",
      label: t("nav.systems_light"),
      to: "/systems/emergency-lighting",
      image: emergencyLightEnv,
      imagePosition: "center 30%",
    },
    {
      icon: IconELV,
      key: "elv",
      label: t("nav.systems_elv"),
      to: "/systems/elv",
      image: elvCctv,
      imagePosition: "center 40%",
    },
    {
      icon: IconSmoke,
      key: "smoke-management",
      label: t("nav.systems_smoke"),
      to: "/systems/smoke-management",
      image: smokeFan,
      imagePosition: "center 55%",
    },
  ];
}

// English/Arabic per-slide headline copy, keyed by category key (not slide index —
// the intro slide sits at index 0, so an index-based lookup would be off by one).
const SLIDE_COPY = {
  en: {
    "fire-fighting": {
      line1: "Rapid Response,",
      line2: "Total Suppression",
      tagline:
        "Pumps, sprinklers, hydrants & automatic suppression systems engineered for total suppression coverage.",
    },
    "fire-alarm": {
      line1: "Early Warning,",
      line2: "Zero Delay",
      tagline:
        "Addressable detection and voice evacuation that warn early and guide everyone out.",
    },
    "emergency-lighting": {
      line1: "Guided Path,",
      line2: "Assured Lighting",
      tagline:
        "Central battery & DALI systems that keep exit paths lit when it matters most.",
    },
    elv: {
      line1: "Smart Connected",
      line2: "Buildings",
      tagline:
        "Access control, CCTV, GRMS, ICT and low-voltage infrastructure across every building.",
    },
    "smoke-management": {
      line1: "Clean Air,",
      line2: "Clear Escape",
      tagline:
        "Ventilation and smoke control systems engineered for safe evacuation.",
    },
  },
  ar: {
    "fire-fighting": {
      line1: "استجابة سريعة،",
      line2: "إخماد كامل",
      tagline:
        "مضخات ورشاشات وحنفيات وأنظمة إطفاء تلقائية مصمّمة لتغطية إخماد شاملة.",
    },
    "fire-alarm": {
      line1: "إنذار مبكر،",
      line2: "بلا تأخير",
      tagline: "كشف قابل للعنونة وإخلاء صوتي يُنذر مبكرًا ويرشد الجميع إلى الأمان.",
    },
    "emergency-lighting": {
      line1: "مسار مُرشد،",
      line2: "إضاءة مضمونة",
      tagline:
        "أنظمة بطارية مركزية وDALI تُبقي مسارات الخروج مضاءة عند الحاجة.",
    },
    elv: {
      line1: "مبانٍ ذكية",
      line2: "متصلة",
      tagline:
        "التحكم بالدخول وكاميرات المراقبة وأنظمة إدارة غرف الفنادق (GRMS) وتقنية المعلومات والاتصالات والبنية التحتية منخفضة الجهد في كل مبنى.",
    },
    "smoke-management": {
      line1: "هواء نظيف،",
      line2: "مخرج آمن",
      tagline: "أنظمة تهوية وتحكم بالدخان مصمّمة لإخلاء آمن.",
    },
  },
};

export default function Hero() {
  const { t, lang } = useLanguage();
  const CATEGORIES_BASE = useCategories(t);
  const heroOverrides = useHeroSlides();
  const site = useSiteSettings();
  const CATEGORIES = CATEGORIES_BASE.map((cat) =>
    cat.key && heroOverrides[cat.key] ? { ...cat, image: heroOverrides[cat.key] } : cat
  );

  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // hide the top contact strip once the visitor scrolls, so the sticky header sits flush at the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const timerRef = useRef(null);

  useEffect(() => {
    if (paused) return;

    timerRef.current = setTimeout(() => {
      setPrev(active);
      setActive((i) => (i + 1) % CATEGORIES.length);
    }, AUTOPLAY_MS);

    return () => clearTimeout(timerRef.current);
  }, [active, paused, CATEGORIES.length]);

  const current = CATEGORIES[active];

  const goTo = (i) => {
    if (i === active) return;

    setPrev(active);
    setActive(i);
  };

  const goPrev = () =>
    goTo((active - 1 + CATEGORIES.length) % CATEGORIES.length);

  const goNext = () => goTo((active + 1) % CATEGORIES.length);

  return (
    <section
      id="home"
      className="relative bg-bgdark text-white overflow-hidden"
    >
      {/* top bar — email, socials & language toggle, pinned above the nav bar */}
      <div className={`fixed top-0 left-0 right-0 z-[210] transition-transform duration-300 ${scrolled ? "-translate-y-full" : "translate-y-0"}`}>
        <TopBar />
      </div>

      {/* radial glow backdrop — shared across the whole section */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 78% 18%, rgba(200,22,29,.22), transparent 60%), radial-gradient(ellipse 700px 500px at 15% 6%, rgba(147,161,194,.14), transparent 60%)",
        }}
      />

      {/* faint grid */}
      <div
        className="absolute inset-0 z-0 opacity-[.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent)",
        }}
      />

      {/* ===== single rotating hero carousel ===== */}
      <div
        className="relative z-[2]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative overflow-hidden min-h-[480px] sm:min-h-[520px] md:min-h-[580px]">
          {/* stacked slide backdrops (crossfade) */}
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.label}
              aria-hidden={i !== active}
              className={`absolute inset-0 z-0 transition-opacity duration-[900ms] ease-[var(--ease)] ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#8ec2dd_0%,#78b0d0_25%,#5c93b3_100%)]" />

              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_25%_55%,rgba(0,42,84,.55)_0%,transparent_70%)]" />

              {cat.intro ? (
                <>
                  {/* AI-generated brand backdrop for the "Think Al Nawras" slide */}
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={cat.image}
                      alt=""
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: cat.imagePosition || "center center",
                        animation:
                          i === active ? "kenBurns 6.5s ease-out forwards" : "none",
                        transformOrigin: cat.imagePosition || "center center",
                      }}
                    />
                  </div>
                  {/* scrim so the white headline stays readable */}
                  <div className="absolute inset-0 bg-black/45" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(0,27,56,.45)_0%,transparent_75%)]" />
                  {/* ambient glow — animated only on this brand slide */}
                  <span
                    className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[52%] h-[80%] rounded-full blur-[90px] opacity-60"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(200,22,29,.32), rgba(200,22,29,.10) 60%, transparent 75%)",
                      animation:
                        i === active
                          ? "pulseGlow 5s ease-in-out infinite"
                          : "none",
                    }}
                  />
                </>
              ) : (
                /* full-bleed environment photo — no color wash, just enough depth for text contrast */
                <>
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition:
                          cat.imagePosition || "center center",
                        animation:
                          i === active
                            ? "kenBurns 6.5s ease-out forwards"
                            : "none",
                        transformOrigin:
                          cat.imagePosition || "center center",
                      }}
                    />
                  </div>

                  {/* neutral scrim — keeps the photo's real colour, enough for text contrast */}
                  <div className="absolute inset-0 bg-black/38" />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#001b38]/70 via-transparent to-[#001b38]/25" />
                </>
              )}

              <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#001b38] to-transparent" />
            </div>
          ))}

          {/* transition flash */}
          {prev !== null && (
            <span
              key={active}
              className="absolute inset-0 z-[1] bg-white pointer-events-none"
              style={{ animation: "heroFlash 700ms ease-out forwards" }}
            />
          )}

          {/* prev arrow navigation */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={
              tx("components.hero.previous_slide", lang, "Previous slide", "الشريحة السابقة")
            }
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 z-[3] h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/40"
            style={{
              [lang === "ar" ? "right" : "left"]: "1.25rem",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* next arrow navigation */}
          <button
            type="button"
            onClick={goNext}
            aria-label={
              tx("components.hero.next_slide", lang, "Next slide", "الشريحة التالية")
            }
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 z-[3] h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/40"
            style={{
              [lang === "ar" ? "left" : "right"]: "4.5rem",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>

          {/* slide dot indicators (mobile/tablet only) */}
          <div className="sm:hidden absolute left-1/2 -translate-x-1/2 bottom-5 z-[3] flex items-center gap-2">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${
                  tx("components.hero.go_to_slide", lang, "Go to slide", "الانتقال إلى الشريحة")
                } ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-6 bg-flame1"
                    : "w-2 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* headline content */}
          <div className="relative z-[2] h-full flex flex-col items-center justify-center text-center max-w-[1280px] w-full mx-auto px-6 sm:px-8 pt-[176px] pb-8 md:pt-[194px] md:pb-10">
            <div className="max-w-[720px] flex flex-col items-center">
              <div
                key={"eyebrow-" + active}
                className="sec-eyebrow sec-eyebrow-lg !mb-3"
                style={{
                  animation: "slideIn .5s var(--ease)",
                }}
              >
                {current.label}
              </div>

              {current.intro ? (
                <>
                  <div className="flex items-center justify-center gap-4 sm:gap-6">
                  {/* candle artwork from the company profile, beside "Think Safety / Think Al Nawras" */}
                  <img
                    key={"candle-" + active}
                    src={candle}
                    alt=""
                    aria-hidden="true"
                    className="shrink-0 w-[72px] h-[72px] sm:w-[104px] sm:h-[104px] md:w-[128px] md:h-[128px] rounded-full shadow-[0_10px_30px_-8px_rgba(0,0,0,.55)] ring-2 ring-white/25"
                    style={{ animation: "slideIn .55s var(--ease) .05s backwards" }}
                  />
                  <h1
                    key={"h-" + active}
                    className="font-display font-extrabold uppercase leading-[1.06] tracking-[-0.01em] text-[24px] sm:text-[32px] md:text-[40px] lg:text-[44px] max-w-[18ch] text-white text-start"
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .05s backwards",
                      textShadow: "0 4px 24px rgba(0,0,0,.45)",
                    }}
                  >
                    {t("hero.h1line1")}
                    <br />
                    {t("hero.h1line2")}{" "}
                    <span className="bg-gradient-to-r from-flame2 via-gold to-flame1 bg-clip-text text-transparent">
                      {t("hero.h1brand")}
                    </span>
                  </h1>
                  </div>

                  <p
                    key={"p-" + active}
                    className="mt-4 text-[14px] sm:text-[15.5px] leading-[1.6] text-steellight max-w-[46ch]"
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .1s backwards",
                    }}
                  >
                    {t("hero.subtitle")}
                  </p>

                  <div
                    key={"b-" + active}
                    className="flex justify-center gap-4 mt-6 flex-wrap"
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .16s backwards",
                    }}
                  >
                    <a href="#contact" className="btn btn-flame">
                      {t("hero.getConsultation")} <IconArrow />
                    </a>

                    <Link to="/products" className="btn btn-ghost">
                      {t("hero.exploreProducts")}
                    </Link>
                  </div>

                  <div
                    key={"c-" + active}
                    className="flex justify-center mt-6 border-t border-white/[.08] flex-wrap"
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .22s backwards",
                    }}
                  >
                    <Counter
                      target={Number(site.stat_projects)}
                      suffix="+"
                      label={t("hero.statProjects")}
                    />
                    <Counter
                      target={Number(site.stat_years)}
                      suffix="+"
                      label={t("hero.statYears")}
                    />
                    <Counter
                      target={Number(site.stat_offices)}
                      suffix=""
                      label={t("hero.statOffices")}
                    />
                    <Counter
                      target={Number(site.stat_brands)}
                      suffix=""
                      label={t("hero.statBrands")}
                    />
                  </div>
                </>
              ) : (
                <>
                  <h2
                    key={"h-" + active}
                    className="font-display font-extrabold uppercase leading-[1.08] tracking-[-0.01em] text-[26px] sm:text-[34px] md:text-[42px]"
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .05s backwards",
                      textShadow: "0 4px 24px rgba(0,0,0,.45)",
                    }}
                  >
                    <span className="block text-white">
                      {
                        (
                          SLIDE_COPY[lang][current.key] ||
                          SLIDE_COPY.en[current.key]
                        )?.line1
                      }
                    </span>

                    <span className="block text-steellight">
                      {
                        (
                          SLIDE_COPY[lang][current.key] ||
                          SLIDE_COPY.en[current.key]
                        )?.line2
                      }
                    </span>
                  </h2>

                  <p
                    key={"p-" + active}
                    className="mt-4 text-[14px] sm:text-[15.5px] leading-[1.6] text-steellight max-w-[42ch]"
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .1s backwards",
                      textShadow: "0 2px 12px rgba(0,0,0,.5)",
                    }}
                  >
                    {
                      (
                        SLIDE_COPY[lang][current.key] ||
                        SLIDE_COPY.en[current.key]
                      )?.tagline
                    }
                  </p>

                  <div
                    key={"b-" + active}
                    style={{
                      animation:
                        "slideIn .55s var(--ease) .16s backwards",
                    }}
                  >
                    <Link
                      to={current.to}
                      className="btn btn-flame mt-6 w-fit"
                    >
                      {t("hero.exploreLabel")} {current.label}{" "}
                      <IconArrow />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* tab bar — "Think Al Nawras" intro tab + one tab per product category */}
        <div className="relative z-[2] border-t border-white/[.08] bg-white/85 backdrop-blur-sm">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex overflow-x-auto sm:grid sm:grid-cols-6 sm:overflow-visible">
            {CATEGORIES.map((cat, i) => {
              const Icon = cat.icon;
              const isActive = i === active;

              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`relative flex items-center justify-center gap-2 min-w-[140px] sm:min-w-0 sm:w-full px-2 sm:px-3 py-4 text-center shrink-0 sm:shrink transition-colors duration-300 ${
                    isActive
                      ? "text-ink bg-white"
                      : "text-ink/75 hover:text-ink"
                  }`}
                >
                  <Icon
                    className={`w-[22px] h-[22px] shrink-0 transition-all duration-300 ${
                      isActive
                        ? "text-flame1 scale-110"
                        : "text-steel"
                    }`}
                  />

                  <span className="text-[13.5px] sm:text-[14px] lg:text-[15px] font-bold leading-tight text-center">
                    {cat.intro ? cat.tabLabel : cat.label}
                  </span>

                  {/* progress underline */}
                  <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-ink/[.08] overflow-hidden">
                    {isActive && (
                      <span
                        key={active}
                        className="block h-full bg-gradient-to-r from-flame1 to-gold"
                        style={{
                          animation: `fillBar ${AUTOPLAY_MS}ms linear forwards`,
                          animationPlayState: paused
                            ? "paused"
                            : "running",
                        }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}