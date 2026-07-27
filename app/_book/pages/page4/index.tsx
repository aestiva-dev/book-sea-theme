import Image from "next/image";
import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";

const Page4 = forwardRef<HTMLDivElement>(function Page4(_, ref) {
  const page = content.page4;

  return (
    <BookPage className="photo-page" pageNumber={3} ref={ref}>
      <div className="tape tape-one" aria-hidden="true" />
      <div className="hero-polaroid">
        <div className="photo-frame">
          <Image
            src={page.image}
            alt={page.imageAlt}
            fill
            priority
            sizes="(max-width: 700px) 75vw, 380px"
          />
        </div>
        <p>{page.caption}</p>
      </div>
      <span className="photo-doodle doodle-one" aria-hidden="true">
        ↝
      </span>
      <span className="photo-doodle doodle-two" aria-hidden="true">
        ♡
      </span>
      <p className="photo-side-note">
        {page.sideNoteLine1}
        <br />
        {page.sideNoteLine2}
      </p>
    </BookPage>
  );
});

export default Page4;
