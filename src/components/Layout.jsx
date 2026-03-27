import { NavLink, Outlet, Link } from 'react-router-dom'
import { MdDashboard, MdSwapHoriz, MdAccountBalance, MdBarChart, MdAdd } from 'react-icons/md'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const navLinks = [
  { to: '/dashboard',   label: 'Dashboard',    icon: <MdDashboard /> },
  { to: '/transactions', label: 'Transactions', icon: <MdSwapHoriz /> },
  { to: '/budget',      label: 'Budget',        icon: <MdAccountBalance /> },
  { to: '/analytics',   label: 'Analytics',     icon: <MdBarChart /> },
]

export default function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon"><MdAccountBalance /></div>
          FinTrack
        </div>

        <div className="sidebar-section-label">Menu</div>
        <nav className="sidebar-nav">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {l.icon}
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-cta">
          <Link to="/transactions/new">
            <MdAdd style={{ fontSize: '1.1rem' }} />
            Add Transaction
          </Link>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>

      <ToastContainer
        position="bottom-right"
        theme="dark"
        autoClose={2500}
        toastStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)' }}
      />
    </div>
  )
}
