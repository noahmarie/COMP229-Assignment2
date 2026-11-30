import CrudManager from "../components/CrudManager";

const fields = [
  { name: "firstname", label: "First name", required: true },
  { name: "lastname", label: "Last name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone" },
  { name: "message", label: "Message", type: "textarea", required: true },
];

// Signed-in users can read the messages; only the admin can add/edit/delete.
export default function ContactList() {
  return (
    <CrudManager
      title="Contact Messages"
      endpoint="/api/contacts"
      fields={fields}
      listAccess="auth"
      heading={(c) => `${c.firstname} ${c.lastname}`}
    />
  );
}
