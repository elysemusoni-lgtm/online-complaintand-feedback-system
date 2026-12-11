import { NavLink, Outlet } from 'react-router'

function Layout() {
  return (
    <>
      <header className="app-header">
        <h1>Online Complaint and Feedback System</h1>
      </header>
      <nav className="app-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/complainants">Complainants</NavLink>
        <NavLink to="/support-agents">Support agents</NavLink>
        <NavLink to="/issue-types">Issue types</NavLink>
        <NavLink to="/help-desks">Help desks</NavLink>
        <NavLink to="/complaints">Complaints</NavLink>
      </nav>
      <main className="page-content">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
