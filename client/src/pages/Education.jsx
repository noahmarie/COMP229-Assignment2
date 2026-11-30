import CrudManager from "../components/CrudManager";
import "./Education.css";

const fields = [
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      { value: "Program", label: "Program / Diploma" },
      { value: "Certification", label: "Certification or credential" },
      { value: "Coursework", label: "Relevant coursework" },
    ],
  },
  { name: "title", label: "Title", required: true },
  { name: "institution", label: "School / issuer" },
  { name: "completion", label: "Date (certifications)", type: "date" },
  { name: "description", label: "Details (new lines are kept)", type: "textarea" },
];

const monthYear = (d) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export default function Education() {
  return (
    <section className="education">
      <h1 className="education-title">Education</h1>

      <CrudManager
        className="wide"
        hideTitle
        endpoint="/api/qualifications"
        fields={fields}
        renderItems={(items, { actions }) => {
          // API returns newest first; show programs/coursework in the order entered
          const ordered = [...items].reverse();
          const programs = ordered.filter((q) => q.category === "Program");
          const coursework = ordered.filter((q) => q.category === "Coursework");
          const certs = ordered
            .filter((q) => q.category === "Certification")
            .sort((a, b) => new Date(b.completion || 0) - new Date(a.completion || 0));

          return (
            <>
              {programs.map((q) => (
                <div className="edu-section" key={q._id}>
                  <h2>{q.title}</h2>
                  {q.institution && <p className="school">{q.institution}</p>}
                  {q.description && (
                    <p className="details" style={{ whiteSpace: "pre-line" }}>
                      {q.description}
                    </p>
                  )}
                  {actions(q)}
                </div>
              ))}

              {certs.length > 0 && (
                <div className="edu-section">
                  <h2>Certifications &amp; Credentials</h2>
                  <ul className="edu-list">
                    {certs.map((q) => (
                      <li key={q._id}>
                        {q.title}
                        {q.completion ? ` (${monthYear(q.completion)})` : ""}
                        {actions(q)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {coursework.length > 0 && (
                <div className="edu-section">
                  <h2>Relevant Coursework</h2>
                  <ul className="edu-list">
                    {coursework.map((q) => (
                      <li key={q._id}>
                        {q.title}
                        {actions(q)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          );
        }}
      />
    </section>
  );
}
