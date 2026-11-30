import CrudManager from "../components/CrudManager";
import "./Contact.css";

const fields = [
  { name: "firstname", label: "First name", required: true },
  { name: "lastname", label: "Last name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone" },
  { name: "message", label: "Message", type: "textarea", required: true },
];

// Public contact form: anyone can send a message, it is saved in MongoDB.
export default function Contact() {
  return (
    <CrudManager
      title="Contact Me"
      endpoint="/api/contacts"
      fields={fields}
      createAccess="public"
      showList={false}
      submitLabel="Send message"
    />
  );
}
