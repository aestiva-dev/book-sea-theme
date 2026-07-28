"use client";

import Image from "next/image";
import { forwardRef, useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import content from "../../content.json";
import BookPage from "../../components/BookPage";

type RevealStage = "closed" | "envelope" | "letter";

const Page8 = forwardRef<HTMLDivElement>(function Page8(_, ref) {
  const page = content.page8;
  const [isMounted, setIsMounted] = useState(false);
  const [revealStage, setRevealStage] = useState<RevealStage>("closed");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (revealStage !== "envelope") {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const revealTimer = window.setTimeout(() => {
      setRevealStage("letter");
    }, prefersReducedMotion ? 80 : 1650);

    return () => window.clearTimeout(revealTimer);
  }, [revealStage]);

  useEffect(() => {
    if (revealStage === "closed") {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setRevealStage("closed");
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [revealStage]);

  const openLetter = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setRevealStage("envelope");
  };

  return (
    <>
      <BookPage className="letter-page" pageNumber={7} ref={ref}>
        <span className="letter-label">{page.label}</span>
        <h2>{page.greeting}</h2>
        <div className="letter-copy">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="signature">{page.signatureIntro}</div>
        <span className="signature-name">{page.signatureName}</span>
        <button
          type="button"
          className="envelope"
          onClick={openLetter}
          onPointerDown={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
          aria-label={page.openLabel}
        >
          <i />
          <b>♥</b>
          <span className="envelope-label">{page.openHint}</span>
        </button>
      </BookPage>

      {isMounted &&
        revealStage !== "closed" &&
        createPortal(
          <div
            className={`letter-modal letter-modal-${revealStage}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={
              revealStage === "letter" ? "letter-modal-title" : undefined
            }
            aria-label={
              revealStage === "envelope" ? page.openLabel : undefined
            }
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setRevealStage("closed");
              }
            }}
          >
            {revealStage === "envelope" ? (
              <div className="letter-opening-scene" aria-live="polite">
                <div className="opening-envelope" aria-hidden="true">
                  <span className="opening-envelope-back" />
                  <div className="opening-envelope-paper">
                    <small>{page.modalEyebrow}</small>
                    <strong>{page.modalTitle}</strong>
                    <i>♡</i>
                  </div>
                  <span className="opening-envelope-flap" />
                  <span className="opening-envelope-front" />
                  <span className="opening-envelope-seal">♥</span>
                </div>
                <p>membuka surat untukmu...</p>
              </div>
            ) : (
              <article className="letter-modal-sheet">
                <span
                  className="modal-sparkle modal-sparkle-one"
                  aria-hidden="true"
                >
                  ✦
                </span>
                <span
                  className="modal-sparkle modal-sparkle-two"
                  aria-hidden="true"
                >
                  ✧
                </span>

                <figure className="letter-modal-photo">
                  <span className="modal-tape" aria-hidden="true" />
                  <div className="letter-modal-image">
                    <Image
                      src={page.photo}
                      alt={page.photoAlt}
                      fill
                      sizes="(max-width: 700px) 78vw, 380px"
                    />
                  </div>
                  <figcaption>{page.photoCaption}</figcaption>
                </figure>

                <div className="letter-modal-copy">
                  <p className="letter-modal-eyebrow">{page.modalEyebrow}</p>
                  <h2 id="letter-modal-title">{page.modalTitle}</h2>
                  <blockquote>{page.deepQuote}</blockquote>
                  <p className="letter-modal-closing">{page.closingQuote}</p>
                  <span className="letter-modal-signature">
                    {page.signatureIntro} {page.signatureName}
                  </span>
                  <button
                    type="button"
                    className="letter-back-button"
                    onClick={() => setRevealStage("closed")}
                    autoFocus
                  >
                    <span>←</span> {page.backButton}
                  </button>
                </div>
              </article>
            )}
          </div>,
          document.body,
        )}
    </>
  );
});

export default Page8;
