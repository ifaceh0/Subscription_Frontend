import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login-admin" replace />;
  }

  try {
    // Decode JWT payload (this is a frontend check, not server verification).
    const payload = token.split(".")[1];

    if (!payload) {
      throw new Error("Invalid token");
    }

    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decodedPayload = JSON.parse(
      window.atob(base64)
    );

    const isAdmin =
      decodedPayload.role === "ROLE_ADMIN" &&
      Number.isFinite(Number(decodedPayload.adminId)) &&
      Number(decodedPayload.exp) * 1000 > Date.now();

    if (!isAdmin) {
      localStorage.removeItem("token");
      return <Navigate to="/login-admin" replace />;
    }

    return children;

  } catch (error) {
    localStorage.removeItem("token");
    return <Navigate to="/login-admin" replace />;
  }
}
