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
import Selesai from "./pages/selesai";

type FlipApi = {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  flip: (page: number, corner?: "top" | "bottom") => void;
};

type BookHandle = {
  pageFlip: () => FlipApi;
};

const totalPages = 10;

export default function GiftBook() {
  const bookRef = useRef<BookHandle | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTurning, setIsTurning] = useState(false);

  const previous = useCallback(() => {
    if (currentPage > 0 && !isTurning) {
      bookRef.current?.pageFlip().flipPrev("bottom");
    }
  }, [currentPage, isTurning]);

  const next = useCallback(() => {
    if (currentPage < totalPages - 1 && !isTurning) {
      bookRef.current?.pageFlip().flipNext("bottom");
    }
  }, [currentPage, isTurning]);

  const restart = useCallback(() => {
    bookRef.current?.pageFlip().flip(0, "top");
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

      <section className="book-stage" aria-label="Buku ucapan interaktif">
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
          disableFlipByClick={false}
          className="flip-book"
          style={{}}
          ref={bookRef}
          onFlip={(event) => setCurrentPage(Number(event.data))}
          onChangeState={(event) => setIsTurning(event.data === "flipping")}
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
          <Selesai onRestart={restart} />
        </HTMLFlipBook>
      </section>

      <nav className="book-controls" aria-label="Navigasi halaman">
        <button
          type="button"
          onClick={previous}
          disabled={currentPage === 0 || isTurning}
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
          disabled={currentPage === totalPages - 1 || isTurning}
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
