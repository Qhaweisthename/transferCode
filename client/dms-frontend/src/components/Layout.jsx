import { Link } from "react-router-dom";

export default function Layout({ children }) {
  const role = "admin"; // Replace with context later

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h1>DMS System</h1>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/documents">Documents</Link>

          {(role === "admin" || role === "approver") && (
            <Link to="/approvals">Approvals</Link>
          )}

          <Link to="/reports">Reports</Link>
          <Link to="/insights">AI Insights</Link>

          {role === "admin" && (
            <Link to="/users">Users</Link>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Header */}
        <header className="top-header">
          <div className="header-left">
            <span>Welcome, <strong>Admin</strong></span>
          </div>
          <button className="logout-btn">Logout</button>
        </header>

        {/* Page Content */}
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}