import { useEffect, useState } from "react";
import { request } from "../api/api";
import { useAuth } from "../context/AuthContext";
import "./CrudManager.css";

const EMAIL_RE = /.+@.+\..+/;

export default function CrudManager({
  title,
  hideTitle = false,
  className = "",
  endpoint,
  fields,
  heading,
  createAccess = "admin",
  listAccess = "public",
  showList = true,
  submitLabel = "Save",
  renderItems,
}) {
  const { user, isAdmin } = useAuth();
  const canCreate = createAccess === "public" || isAdmin;
  const canList = showList && (listAccess === "public" || !!user);

  const emptyValues = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const [items, setItems] = useState([]);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      setItems(await request(endpoint));
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    }
  }

  useEffect(() => {
    if (canList) load();
    else setItems([]);
  }, [canList, endpoint]);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: "" }));
  }

  function validate() {
    const errs = {};
    fields.forEach((f) => {
      const v = String(values[f.name] ?? "").trim();
      if (f.required && !v) errs[f.name] = `${f.label} is required`;
      else if (f.type === "email" && v && !EMAIL_RE.test(v))
        errs[f.name] = "Enter a valid email address";
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function resetForm() {
    setValues(emptyValues);
    setErrors({});
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    if (!validate()) return;

    setLoading(true);
    try {
      if (editingId) {
        await request(`${endpoint}/${editingId}`, { method: "PUT", body: values });
        setStatus({ type: "success", text: "Updated successfully." });
      } else {
        await request(endpoint, { method: "POST", body: values });
        setStatus({
          type: "success",
          text: createAccess === "public" ? "Message sent. Thank you!" : "Created successfully.",
        });
      }
      resetForm();
      if (canList) await load();
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(item) {
    setEditingId(item._id);
    setValues(
      Object.fromEntries(
        fields.map((f) => [
          f.name,
          f.type === "date" ? (item[f.name] || "").slice(0, 10) : item[f.name] ?? "",
        ])
      )
    );
    setErrors({});
    setStatus({ type: "", text: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(item) {
    if (!window.confirm("Delete this entry? This cannot be undone.")) return;
    try {
      await request(`${endpoint}/${item._id}`, { method: "DELETE" });
      setStatus({ type: "success", text: "Deleted." });
      if (editingId === item._id) resetForm();
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    }
  }

  // Edit / Delete buttons, shown to the admin only
  const actions = (item) =>
    isAdmin ? (
      <div className="crud-actions">
        <button type="button" onClick={() => handleEdit(item)}>
          Edit
        </button>
        <button type="button" className="danger" onClick={() => handleDelete(item)}>
          Delete
        </button>
      </div>
    ) : null;

  return (
    <section className={`crud ${className}`}>
      {!hideTitle && <h1>{title}</h1>}

      {status.text && (
        <p className={`crud-status ${status.type}`} role="status">
          {status.text}
        </p>
      )}

      {canCreate && (
        <form className="crud-form" onSubmit={handleSubmit} noValidate>
          <h2>{editingId ? "Edit entry" : "Add new"}</h2>
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              {f.required && " *"}
              {f.type === "textarea" ? (
                <textarea
                  name={f.name}
                  rows="4"
                  value={values[f.name]}
                  onChange={handleChange}
                />
              ) : f.type === "select" ? (
                <select name={f.name} value={values[f.name]} onChange={handleChange}>
                  <option value="">Select...</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={f.name}
                  type={f.type || "text"}
                  value={values[f.name]}
                  onChange={handleChange}
                />
              )}
              {errors[f.name] && <span className="field-error">{errors[f.name]}</span>}
            </label>
          ))}
          <div className="crud-actions">
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : editingId ? "Update" : submitLabel}
            </button>
            {editingId && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {showList && !canList && <p>Please sign in to view this list.</p>}

      {canList && items.length === 0 && <p>Nothing here yet.</p>}

      {canList && items.length > 0 && renderItems && renderItems(items, { isAdmin, actions })}

      {canList && items.length > 0 && !renderItems && (
        <div className="crud-list">
          {items.map((item) => (
            <article key={item._id} className="crud-card">
              <h3>{heading(item)}</h3>
              {fields.map((f) =>
                item[f.name] ? (
                  <p key={f.name}>
                    <strong>{f.label}:</strong>{" "}
                    {f.type === "date"
                      ? new Date(item[f.name]).toLocaleDateString(undefined, { timeZone: "UTC" })
                      : item[f.name]}
                  </p>
                ) : null
              )}
              {actions(item)}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}