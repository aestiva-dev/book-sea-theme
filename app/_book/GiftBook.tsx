"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import content from "./content.json";
import { Bubbles, OceanSprite } from "./components/Decorations";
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
import Page11 from "./pages/page11";
import Selesai from "./pages/selesai";

type FlipApi = {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  turnToPage: (page: number) => void;
};

type BookHandle = { pageFlip: () => FlipApi };

const totalPages = 12;

function AquariumBackground() {
  return (
    <div className="aquarium" aria-hidden="true">
      <div className="water-surface"><i /><i /></div>
      <div className="sun-rays"><i /><i /><i /><i /></div>
      <Bubbles className="ambient-bubbles bubbles-a" />
      <Bubbles className="ambient-bubbles bubbles-b" />
      <Bubbles className="ambient-bubbles bubbles-c" />
      <OceanSprite name="shark" className="ambient-fish ambient-shark" />
      <OceanSprite name="lumba" className="ambient-fish ambient-dolphin" />
      <OceanSprite name="turtle" className="ambient-fish ambient-turtle" />
      <OceanSprite name="nemo" className="ambient-fish ambient-nemo" />
      <OceanSprite name="karang1" className="ambient-reef reef-one" />
      <OceanSprite name="karang3" className="ambient-reef reef-two" />
      <OceanSprite name="karang7" className="ambient-reef reef-three" />
      <OceanSprite name="rumputlaut" className="ambient-reef sea-grass" />
      <div className="sea-floor" />
    </div>
  );
}

export default function GiftBook() {
  const bookRef = useRef<BookHandle | null>(null);
  const restartTimersRef = useRef<number[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const [isCoverCentered, setIsCoverCentered] = useState(true);
  const [isBackCoverCentered, setIsBackCoverCentered] = useState(false);

  const previous = useCallback(() => {
    if (currentPage > 0 && !isTurning && !isRestarting) {
      if (currentPage === 1) {
        setIsCoverCentered(true);
      }
      if (currentPage === totalPages - 1) {
        setIsBackCoverCentered(false);
      }
      bookRef.current?.pageFlip().flipPrev("bottom");
    }
  }, [currentPage, isRestarting, isTurning]);

  const next = useCallback(() => {
    if (currentPage < totalPages - 1 && !isTurning && !isRestarting) {
      if (currentPage === 0) {
        setIsCoverCentered(false);
      }
      if (currentPage === totalPages - 2) {
        setIsBackCoverCentered(true);
      }
      bookRef.current?.pageFlip().flipNext("bottom");
    }
  }, [currentPage, isRestarting, isTurning]);

  const restart = useCallback(() => {
    const pageFlip = bookRef.current?.pageFlip();
    if (!pageFlip || isRestarting) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pageFlip.turnToPage(0);
      setCurrentPage(0);
      setIsCoverCentered(true);
      setIsBackCoverCentered(false);
      setIsTurning(false);
      return;
    }

    setIsRestarting(true);
    setIsTurning(true);
    const resetTimer = window.setTimeout(() => {
      pageFlip.turnToPage(0);
      setCurrentPage(0);
      setIsCoverCentered(true);
      setIsBackCoverCentered(false);
    }, 650);
    const finishTimer = window.setTimeout(() => {
      setIsRestarting(false);
      setIsTurning(false);
    }, 1500);
    restartTimersRef.current = [resetTimer, finishTimer];
  }, [isRestarting]);

  useEffect(
    () => () =>
      restartTimersRef.current.forEach((timer) => window.clearTimeout(timer)),
    [],
  );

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
      <AquariumBackground />
      <div className="grain" aria-hidden="true" />

      <header className="topbar">
        <button
          className="brand"
          type="button"
          onClick={() => bookRef.current?.pageFlip().turnToPage(0)}
          aria-label="Kembali ke sampul"
        >
          <span>{content.site.brandInitial}</span>
          <span className="brand-script">{content.site.brandName}</span>
        </button>
        <p>{content.site.subtitle}</p>
        <span className="edition">{content.site.edition}</span>
      </header>

      <section
        className={`book-stage${isCoverCentered ? " is-cover-centered" : ""}${isBackCoverCentered ? " is-back-cover-centered" : ""}${isRestarting ? " is-restarting" : ""}`}
        aria-label="Buku cinta interaktif Arsya dan Angel"
      >
        <div className="book-glow" aria-hidden="true" />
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
          flippingTime={1050}
          usePortrait
          startZIndex={10}
          autoSize
          maxShadowOpacity={0.36}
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
          onFlip={(event) => {
            const page = Number(event.data);
            setCurrentPage(page);
            setIsCoverCentered(page === 0);
            setIsBackCoverCentered(page === totalPages - 1);
          }}
          onChangeState={(event) => {
            if (!isRestarting) setIsTurning(event.data === "flipping");
          }}
          aria-label="Buku kenangan Arsya dan Angel"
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
          <Page11 onClose={next} />
          <Selesai onRestart={restart} />
        </HTMLFlipBook>

        {isRestarting && (
          <div className="dive-transition" aria-hidden="true">
            <div className="dive-ring ring-a" />
            <div className="dive-ring ring-b" />
            <div className="dive-heart">A × A</div>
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
              ? "permukaan"
              : currentPage === totalPages - 1
                ? "sampul belakang"
                : currentPage === totalPages - 2
                  ? "penutup"
                  : `kenangan ${currentPage} / 9`}
          </span>
          <div className="progress-track" aria-hidden="true">
            <i style={{ width: `${(currentPage / (totalPages - 1)) * 100}%` }} />
          </div>
        </div>
        <button
          type="button"
          onClick={next}
          disabled={currentPage === totalPages - 1 || isTurning || isRestarting}
          aria-label="Halaman berikutnya"
        >
          →
        </button>
      </nav>
      <p className="interaction-hint">
        <span>↔</span> geser halaman untuk menyelam lebih dalam
      </p>
    </main>
  );
}
