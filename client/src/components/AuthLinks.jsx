import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthLinks() {
  const { user, isAdmin, signout } = useAuth();
  const navigate = useNavigate();

  async function handleSignout() {
    await signout();
    navigate("/");
  }

  if (!user) {
    return (
      <>
        <li><Link to="/signin">Sign In</Link></li>
        <li><Link to="/signup">Sign Up</Link></li>
      </>
    );
  }

  return (
    <>
      <li><Link to="/contacts">Messages</Link></li>
      <li className="auth-user">
        {user.name}
        {isAdmin ? " (Admin)" : ""}
      </li>
      <li>
        <button type="button" className="auth-signout" onClick={handleSignout}>
          Sign Out
        </button>
      </li>
    </>
  );
}