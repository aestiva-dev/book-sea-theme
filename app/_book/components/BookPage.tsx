import { forwardRef, type ReactNode } from "react";

type BookPageProps = {
  children: ReactNode;
  className?: string;
  pageNumber?: number;
  hard?: boolean;
};

const BookPage = forwardRef<HTMLDivElement, BookPageProps>(function BookPage(
  { children, className = "", pageNumber, hard = false },
  ref,
) {
  return (
    <div
      className={`book-page ${className}`}
      ref={ref}
      data-density={hard ? "hard" : "soft"}
    >
      <div className="paper-texture" aria-hidden="true" />
      <div className="page-caustics" aria-hidden="true" />
      <div className="page-content">{children}</div>
      {pageNumber !== undefined && (
        <span className="page-number">{String(pageNumber).padStart(2, "0")}</span>
      )}
    </div>
  );
});

export default BookPage;
