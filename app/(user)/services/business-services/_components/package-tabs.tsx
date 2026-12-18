"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check, MessageCircle } from "lucide-react";

export interface SetupPackage {
  name: string;
  visa: string;
  tag?: string;
  price: string;
  features: string[];
}

export interface EmiratePackages {
  emirate: string;
  packages: SetupPackage[];
}

interface Props {
  groups: EmiratePackages[];
  whatsapp: string;
}

/** Package price cards with a tab per emirate. */
const PackageTabs = ({ groups, whatsapp }: Props) => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { emirate, packages } = groups[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = groups.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];

    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div
        aria-label="Choose an emirate"
        className="faq-tabs"
        role="tablist"
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        {groups.map((g, i) => (
          <button
            key={g.emirate}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            aria-controls="pkg-panel"
            aria-selected={active === i}
            className={`faq-tab${active === i ? " active" : ""}`}
            id={`pkg-tab-${i}`}
            role="tab"
            tabIndex={active === i ? 0 : -1}
            type="button"
            onClick={() => setActive(i)}
          >
            {g.emirate}
          </button>
        ))}
      </div>
      <div
        aria-labelledby={`pkg-tab-${active}`}
        className="price-grid"
        id="pkg-panel"
        role="tabpanel"
      >
        {packages.map((p) => {
          const message = `Hi Dimondra, I'm interested in the ${p.name} package in ${emirate} (from AED ${p.price}).`;

          return (
            <article
              key={p.name}
              className={`price-card${p.tag ? " tagged" : ""}`}
            >
              {p.tag ? <span className="tag">{p.tag}</span> : null}
              <h3>{p.name}</h3>
              <p className="pkg-name">{p.visa}</p>
              <div className="price-row">
                <span className="unit">Starting from</span>
                <span className="price">AED {p.price}*</span>
              </div>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check aria-hidden="true" strokeWidth={2.4} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="opt-cta">
                <a className="btn btn-gold" href="#consult">
                  Get Started
                </a>
                <a
                  aria-label={`WhatsApp us about the ${p.name} package in ${emirate}`}
                  className="opt-ico wa"
                  href={`${whatsapp}?text=${encodeURIComponent(message)}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};

export default PackageTabs;
