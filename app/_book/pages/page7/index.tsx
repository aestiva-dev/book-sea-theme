import { forwardRef } from "react";
import content from "../../content.json";
import BookPage from "../../components/BookPage";

const Page7 = forwardRef<HTMLDivElement>(function Page7(_, ref) {
  const page = content.page7;

  return (
    <BookPage className="letter-page" pageNumber={6} ref={ref}>
      <span className="letter-label">{page.label}</span>
      <h2>{page.greeting}</h2>
      <div className="letter-copy">
        {page.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="signature">{page.signatureIntro}</div>
      <span className="signature-name">{page.signatureName}</span>
      <div className="envelope" aria-hidden="true">
        <i />
        <b>♥</b>
      </div>
    </BookPage>
  );
});

export default Page7;
