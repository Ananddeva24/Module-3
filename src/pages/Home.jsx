import { useEffect, useState } from 'react'
import api from '../services/api'
import UserCard from '../components/UserCard'


export default function Home() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')


    useEffect(() => {
        let active = true
        setLoading(true)
        setError('')
        api.get('/users')
            .then((res) => {
                if (!active) return
                setUsers(res.data || [])
            })
            .catch((err) => {
                if (!active) return
                setError(err.message)
            })
            .finally(() => active && setLoading(false))
        return () => { active = false }
    }, [])


    if (loading) return <div style={center}>Loading users…</div>
    if (error) return <div style={{ ...center, color: 'crimson' }}>Failed to load: {error}</div>


    return (
        <section style={{ maxWidth: 1200, margin: '0 auto' }}>
            <h2 style={{ margin: '0 0 1rem' }}>External Users</h2>
            <div style={grid}>
                {users.map((u) => (
                    <UserCard key={u.id} user={u} />
                ))}
            </div>
        </section>
    )
}


const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '1rem'
}
const center = { display: 'grid', placeItems: 'center', minHeight: '40vh' }