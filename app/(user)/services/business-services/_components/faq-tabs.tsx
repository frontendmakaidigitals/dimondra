"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqGroup {
  name: string;
  items: { q: string; a: string }[];
}

/** Tabbed FAQ accordion. All answers are server-rendered; JS only toggles them. */
const FaqTabs = ({ groups }: { groups: FaqGroup[] }) => {
  const [active, setActive] = useState(groups[0]?.name);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <div className="faq-tabs" role="tablist">
        {groups.map((g) => (
          <button
            key={g.name}
            aria-selected={active === g.name}
            className={`faq-tab${active === g.name ? " active" : ""}`}
            role="tab"
            type="button"
            onClick={() => {
              setActive(g.name);
              setOpen(null);
            }}
          >
            {g.name}
          </button>
        ))}
      </div>
      <div className="faq-list">
        {groups.map((g) => (
          <div key={g.name} hidden={active !== g.name} role="tabpanel">
            {g.items.map((item) => {
              const isOpen = open === item.q;

              return (
                <div
                  key={item.q}
                  className={`faq-item${isOpen ? " open" : ""}`}
                >
                  <button
                    aria-expanded={isOpen}
                    className="faq-q"
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.q)}
                  >
                    {item.q}
                    <ChevronDown aria-hidden="true" />
                  </button>
                  <div className="faq-a">
                    <div>
                      <div className="inner">{item.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
};

export default FaqTabs;
