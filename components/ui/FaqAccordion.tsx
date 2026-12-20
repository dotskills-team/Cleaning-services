"use client";

import { useId, useState } from "react";
import { renderInlineLinks } from "@/lib/inline-links";
import type { Faq } from "@/lib/types";

/**
 * FAQ accordion. Every answer is always in the DOM (so search engines and
 * no-JS readers see the full text matching the FAQPage schema); closed
 * answers are hidden with the `hidden` attribute.
 *
 * Class hooks for globals.css:
 *   .faq-list            wrapper
 *   .faq-item            one question/answer pair
 *   .faq-item.is-open    the currently open item
 *   .faq-question        the toggle <button> inside the <h3>
 *   .faq-icon            the +/− indicator inside the button
 *   .faq-answer          answer panel (must respect [hidden]:
 *                        `.faq-answer[hidden] { display: none; }`)
 */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-faq-button-${index}`;
        const panelId = `${baseId}-faq-panel-${index}`;
        return (
          <div
            key={faq.question}
            className={open ? "faq-item is-open" : "faq-item"}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                className="faq-question"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className="faq-answer"
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <p>{renderInlineLinks(faq.answer)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
