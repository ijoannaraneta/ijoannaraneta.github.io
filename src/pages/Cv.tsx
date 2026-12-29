import { cvFiles } from "../data";
import CvViewer from "../components/CvViewer";

export default function Cv() {
  return (
    <section className="section">
      <div className="shell">
        <h1>My CV</h1>
        <p className="lead">Read it here, or download the format that suits you.</p>
        <ul className="downloads">
          {cvFiles.map((file) => (
            <li key={file.format}>
              <a href={file.path} download>
                <strong>Download {file.format}</strong>
                <span>{file.description}</span>
              </a>
            </li>
          ))}
        </ul>
        <CvViewer path={cvFiles[0].path} />
      </div>
    </section>
  );
}
