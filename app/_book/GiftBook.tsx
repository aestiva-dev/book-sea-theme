"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import content from "./content.json";
import Page1 from "./pages/page1";
import Page2 from "./pages/page2";
import Page3 from "./pages/page3";
import Page4 from "./pages/page4";
import Page5 from "./pages/page5";
import Page6 from "./pages/page6";
import Page7 from "./pages/page7";
import Page8 from "./pages/page8";
import Page9 from "./pages/page9";
import Page10 from "./pages/page10";
import Selesai from "./pages/selesai";

type FlipApi = {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  flip: (page: number, corner?: "top" | "bottom") => void;
  turnToPage: (page: number) => void;
};

type BookHandle = {
  pageFlip: () => FlipApi;
};

const totalPages = 11;

export default function GiftBook() {
  const bookRef = useRef<BookHandle | null>(null);
  const restartTimersRef = useRef<number[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);

  const previous = useCallback(() => {
    if (currentPage > 0 && !isTurning && !isRestarting) {
      bookRef.current?.pageFlip().flipPrev("bottom");
    }
  }, [currentPage, isRestarting, isTurning]);

  const next = useCallback(() => {
    if (currentPage < totalPages - 1 && !isTurning && !isRestarting) {
      bookRef.current?.pageFlip().flipNext("bottom");
    }
  }, [currentPage, isRestarting, isTurning]);

  const restart = useCallback(() => {
    const pageFlip = bookRef.current?.pageFlip();
    if (!pageFlip || isRestarting) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pageFlip.turnToPage(0);
      setCurrentPage(0);
      setIsTurning(false);
      return;
    }

    setIsRestarting(true);
    setIsTurning(true);

    const resetTimer = window.setTimeout(() => {
      pageFlip.turnToPage(0);
      setCurrentPage(0);
    }, 760);

    const finishTimer = window.setTimeout(() => {
      setIsRestarting(false);
      setIsTurning(false);
    }, 1850);

    restartTimersRef.current = [resetTimer, finishTimer];
  }, [isRestarting]);

  useEffect(() => {
    return () => {
      restartTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        next();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, previous]);

  return (
    <main className="experience">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#" aria-label="Kembali ke sampul">
          <span>{content.site.brandInitial}</span>
          <span className="brand-script">{content.site.brandName}</span>
        </a>
        <p>{content.site.subtitle}</p>
        <span className="edition">{content.site.edition}</span>
      </header>

      <section
        className={`book-stage${isRestarting ? " is-restarting" : ""}`}
        aria-label="Buku ucapan interaktif"
      >
        <div className="table-star star-one" aria-hidden="true">
          ✦
        </div>
        <div className="table-star star-two" aria-hidden="true">
          ✧
        </div>
        <div className="table-heart" aria-hidden="true">
          ♡
        </div>

        <HTMLFlipBook
          width={430}
          height={590}
          minWidth={280}
          maxWidth={430}
          minHeight={384}
          maxHeight={590}
          size="stretch"
          startPage={0}
          drawShadow
          flippingTime={1150}
          usePortrait
          startZIndex={10}
          autoSize
          maxShadowOpacity={0.42}
          showCover
          mobileScrollSupport
          clickEventForward
          useMouseEvents
          swipeDistance={25}
          showPageCorners
          disableFlipByClick
          className="flip-book"
          style={{}}
          ref={bookRef}
          onFlip={(event) => setCurrentPage(Number(event.data))}
          onChangeState={(event) => {
            if (!isRestarting) {
              setIsTurning(event.data === "flipping");
            }
          }}
          aria-label="Buku kenangan"
        >
          <Page1 onOpen={next} />
          <Page2 />
          <Page3 />
          <Page4 />
          <Page5 />
          <Page6 />
          <Page7 />
          <Page8 />
          <Page9 />
          <Page10 />
          <Selesai onRestart={restart} />
        </HTMLFlipBook>

        {isRestarting && (
          <div className="restart-fold-transition" aria-hidden="true">
            <div className="restart-fold-book">
              <span className="restart-book-back" />
              <span className="restart-fold-sheet restart-sheet-one">
                <i>♡</i>
              </span>
              <span className="restart-fold-sheet restart-sheet-two">
                <i>✦</i>
              </span>
              <span className="restart-fold-sheet restart-sheet-three">
                <i>♡</i>
              </span>
              <div className="restart-closing-cover">
                <div>
                  <span>{content.site.brandInitial}</span>
                  <strong>{content.site.brandName}</strong>
                  <small>our story starts again</small>
                </div>
              </div>
              <span className="restart-book-spine" />
            </div>
          </div>
        )}
      </section>

      <nav className="book-controls" aria-label="Navigasi halaman">
        <button
          type="button"
          onClick={previous}
          disabled={currentPage === 0 || isTurning || isRestarting}
          aria-label="Halaman sebelumnya"
        >
          ←
        </button>
        <div className="progress-wrap">
          <span className="progress-label">
            {currentPage === 0
              ? "sampul"
              : currentPage === totalPages - 1
                ? "selesai"
                : `halaman ${currentPage}`}
          </span>
          <div className="progress-track" aria-hidden="true">
            <i
              style={{
                width: `${(currentPage / (totalPages - 1)) * 100}%`,
              }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={next}
          disabled={
            currentPage === totalPages - 1 || isTurning || isRestarting
          }
          aria-label="Halaman berikutnya"
        >
          →
        </button>
      </nav>
      <p className="interaction-hint">
        <span>↔</span> geser atau klik ujung halaman
      </p>
    </main>
  );
}
