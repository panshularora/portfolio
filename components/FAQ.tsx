"use client";

import { faq } from "@/lib/content";
import { useState } from "react";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx((cur) => (cur === idx ? null : idx));
  };

  return (
    <section id="faq" className="faq" aria-label="Frequently Asked Questions">
      <p className="kicker">FAQ</p>
      <h2>Questions.</h2>
      <div className="faq-list">
        {faq.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`faq-item ${isOpen ? "is-open" : ""}`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-ans-${idx}`}
              >
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <div
                id={`faq-ans-${idx}`}
                className="faq-answer-wrap"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                }}
              >
                <div className="faq-answer-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
