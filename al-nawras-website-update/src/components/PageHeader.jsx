import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

/**
 * Page banner.
 *   image   — banner photo
 *   brandBg — one of the official AL NAWRAS section backgrounds (systems & partners):
 *             shown at full strength, anchored right so the product stays visible,
 *             with a navy gradient only behind the text on the left
 *   sky     — About pages: photo clearly visible with a light navy wash
 *   vivid   — product catalogue banner
 */
export default function PageHeader({ eyebrow, eyebrowClassName = "", title, desc, crumbs = [], image, vivid = false, sky = false, brandBg = false }) {
  const { t } = useLanguage();
  // brand backgrounds: the banner takes the image's own proportions (capped), so the
  // picture is shown as designed and the product never slides under the headline
  const [ratio, setRatio] = useState(null);
  const onImgLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    if (w && h) setRatio(w / h);
  };
  const brandStyle = brandBg ? { "--ratio": ratio || 2.4 } : undefined;
  return (
    <div
      className={`relative bg-bgdark text-white overflow-hidden ${brandBg ? "page-header-brand flex items-center" : ""}`}
      style={brandStyle}
    >
      {/* navy backdrop with radial glow + grid, matching the site's dark hero treatment */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 82% 10%, rgba(200,22,29,.22), transparent 60%), radial-gradient(ellipse 700px 500px at 10% 0%, rgba(147,161,194,.14), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 z-0 opacity-[.3]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 20%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 20%, black, transparent)",
        }}
      />
      {image && (
        <div className="absolute inset-0 z-0">
          <img
            key={image}
            src={image}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover ${vivid || sky || brandBg ? "opacity-100" : "opacity-70"} ${brandBg ? "object-[72%_center] md:object-right" : ""}`}
            onLoad={brandBg ? onImgLoad : undefined}
          />
          {/* uniform wash so text stays readable no matter how bright the photo is,
              plus a top-anchored gradient for extra depth right behind the text */}
          {brandBg ? (
            <>
              {/* navy only where the text sits; the product on the right stays clean */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(90deg, rgba(0,27,56,.9) 0%, rgba(0,42,84,.62) 38%, rgba(0,42,84,0) 72%)" }}
              />
              {/* phones & tablets: the text spans most of the width, so a light overall wash */}
              <div className="absolute inset-0 bg-[#001b38]/40 lg:hidden" />
            </>
          ) : sky ? (
            <>
              {/* About pages: photo clearly visible, a light navy wash that is
                  strongest only behind the text */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#002a54]/55 via-[#1b3f6e]/25 to-[#3c5f8c]/5" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#1b3f6e]/25" />
            </>
          ) : vivid ? (
            <>
              {/* blue wash in the same tones as the search band below, so header + band read as one piece */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#3c5f8c]/80 via-[#001b38]/45 to-[#001b38]/20" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#001b38]" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-bgdarker/55" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent" />
            </>
          )}
        </div>
      )}

      <div className={`relative z-[1] max-w-[1280px] mx-auto px-8 pt-14 pb-14 md:pt-[72px] md:pb-16 ${brandBg ? "w-full" : ""}`}>
        <div className="flex items-center gap-2 text-[12.5px] text-steellight mb-6">
          <Link to="/" className="hover:text-flame2 transition-colors">
            {t("nav.home")}
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="opacity-50">/</span>
              {c.href ? (
                <Link to={c.href} className="hover:text-flame2 transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </span>
          ))}
        </div>
        {eyebrow && <div className={`sec-eyebrow sec-eyebrow-lg ${eyebrowClassName}`}>{eyebrow}</div>}
        <h1
          className={`font-display font-bold leading-[1.08] tracking-[-0.015em] !text-white ${
            brandBg ? "text-[32px] md:text-[44px] max-w-[14ch]" : "text-[34px] md:text-[50px] max-w-[20ch]"
          }`}
          style={sky || brandBg ? { textShadow: "0 2px 18px rgba(0,27,56,.5)" } : undefined}
        >
          {title}
        </h1>
        {desc && (
          <p
            className={`mt-5 text-[15px] md:text-[16.5px] leading-[1.7] ${brandBg ? "max-w-[44ch]" : "max-w-[62ch]"} ${sky || brandBg ? "text-white font-medium" : "text-steellight"}`}
            style={sky || brandBg ? { textShadow: "0 1px 10px rgba(0,27,56,.55)" } : undefined}
          >
            {desc}
          </p>
        )}
      </div>
    </div>
  );
}
