import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'


export default function App() {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header style={styles.header}>
                <h1 style={{ margin: 0, fontSize: 20 }}>Scalable React Redux App</h1>
                <nav style={styles.nav}>
                    <NavLink to="/" style={styles.link}>Home</NavLink>
                    <NavLink to="/dashboard" style={styles.link}>Dashboard</NavLink>
                </nav>
            </header>


            <main style={{ flex: 1, padding: '1rem' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </main>


            <footer style={styles.footer}>
                <small>Built with React Router, Redux & Axios</small>
            </footer>
        </div>
    )
}


const styles = {
    header: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        padding: '0.8rem 1rem',
        borderBottom: '1px solid #eee',
        position: 'sticky',
        top: 0,
        backdropFilter: 'blur(6px)'
    },
    nav: { display: 'flex', gap: '1rem' },
    link: ({ isActive }) => ({
        textDecoration: 'none',
        fontWeight: 600,
        color: isActive ? '#2563eb' : '#111',
        borderBottom: isActive ? '2px solid #2563eb' : '2px solid transparent',
        paddingBottom: 2
    }),
    footer: { padding: '1rem', textAlign: 'center', borderTop: '1px solid #eee' }
}