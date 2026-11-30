import CrudManager from "../components/CrudManager";
import "./Projects.css";

const fields = [
  { name: "title", label: "Project title", required: true },
  { name: "role", label: "Role", required: true },
  { name: "outcome", label: "Outcome", type: "textarea", required: true },
  { name: "imageUrl", label: "Image path or URL (e.g. /projects/pawpals.jpg)" },
];

export default function Projects() {
  return (
    <section className="projects">
      <h1 className="projects-title">My Projects</h1>

      <CrudManager
        className="wide"
        hideTitle
        endpoint="/api/projects"
        fields={fields}
        renderItems={(items, { actions }) => (
          <div className="projects-grid">
            {[...items].reverse().map((p) => (
              <div className="project-card" key={p._id}>
                {p.imageUrl && (
                  <img src={p.imageUrl} alt={p.title} className="project-img" />
                )}
                <h2>{p.title}</h2>
                <p>
                  <strong>Role:</strong> {p.role}
                  <br />
                  <strong>Outcome:</strong> {p.outcome}
                </p>
                {actions(p)}
              </div>
            ))}
          </div>
        )}
      />
    </section>
  );
}
