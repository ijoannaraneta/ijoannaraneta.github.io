interface Props {
  path: string;
}

/** Shows the PDF in the page. Phones can't scroll embedded PDFs, so they get a link instead. */
export default function CvViewer({ path }: Props) {
  return (
    <>
      <object className="cv-viewer" data={path} type="application/pdf" aria-label="My CV as a PDF">
        <p>
          Your browser can’t show PDFs in the page. <a href={path}>Open my CV</a> instead.
        </p>
      </object>
      <p className="cv-link">
        <a href={path} className="button button-solid">
          Open my CV
        </a>
      </p>
    </>
  );
}
