import Image from "next/image";
import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";

const Page10 = forwardRef<HTMLDivElement>(function Page10(_, ref) {
  const page = content.page10;

  return (
    <BookPage className="final-photo-page" pageNumber={9} ref={ref}>
      <div className="final-image">
        <Image
          src={page.image}
          alt={page.imageAlt}
          fill
          sizes="(max-width: 700px) 80vw, 390px"
        />
      </div>
      <div className="final-overlay">
        <span>{page.eyebrow}</span>
        <h2>
          {page.titleLine1}
          <br />
          {page.titleLine2}
        </h2>
        <p>{page.caption}</p>
      </div>
      <span className="final-heart" aria-hidden="true">
        ♡
      </span>
    </BookPage>
  );
});

export default Page10;
