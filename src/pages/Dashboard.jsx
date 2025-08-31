import { useDispatch, useSelector } from 'react-redux'
import { addUser, deleteUser, updateUser } from '../redux/action'
import UserForm from '../components/UserForm'
import { useMemo, useState } from 'react'

export default function Dashboard() {
    const users = useSelector((s) => s.users)
    const dispatch = useDispatch()

    const [editing, setEditing] = useState(null)
    const [query, setQuery] = useState('')

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return users
        return users.filter((u) =>
            [u.firstname, u.lastname, u.email, u.phone]
                .filter(Boolean)
                .some((x) => String(x).toLowerCase().includes(q))
        )
    }, [users, query])

    const onAdd = (form) => {
        const id = crypto.randomUUID()
        dispatch(addUser({ id, ...form }))
    }

    const onUpdate = (form) => {
        dispatch(updateUser({ id: editing.id, ...form }))
        setEditing(null)
    }

    return (
        <section style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gap: 16 }}>
            <h2 style={{ margin: '0 0 4px' }}>Dashboard — CRUD (Redux)</h2>
            <p style={{ margin: 0, color: '#6b7280' }}>
                Create, search, update, and delete custom users. State persists to localStorage in real time.
            </p>

            <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr' }}>
                <div style={{ display: 'grid', gap: 12 }}>
                    <input
                        placeholder="Search users by name, email, phone"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #e5e7eb' }}
                    />

                    {editing ? (
                        <div>
                            <h3 style={{ margin: '8px 0' }}>Edit User</h3>
                            <UserForm initial={editing} onSubmit={onUpdate} />
                            <button onClick={() => setEditing(null)} style={linkBtn}>Cancel</button>
                        </div>
                    ) : (
                        <div>
                            <h3 style={{ margin: '8px 0' }}>Add User</h3>
                            <UserForm onSubmit={onAdd} />
                        </div>
                    )}
                </div>

                <div style={{ display: 'grid', gap: 12 }}>
                    <div style={listHead}>
                        <span style={{ flex: 2 }}>Name</span>
                        <span style={{ flex: 3 }}>Email</span>
                        <span style={{ flex: 2 }}>Phone</span>
                        <span style={{ width: 140, textAlign: 'right' }}>Actions</span>
                    </div>

                    <div style={{ display: 'grid', gap: 8 }}>
                        {filtered.length === 0 && (
                            <div style={{ padding: 12, textAlign: 'center', color: '#6b7280' }}>
                                No users yet. Add one above!
                            </div>
                        )}
                        {filtered.map((u) => (
                            <div key={u.id} style={row}>
                                <span style={{ flex: 2, fontWeight: 600 }}>
                                    {[u.firstname, u.lastname].filter(Boolean).join(' ')}
                                </span>
                                <span style={{ flex: 3 }}>{u.email}</span>
                                <span style={{ flex: 2 }}>{u.phone || '—'}</span>
                                <span style={{ width: 140, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                    <button style={secondaryBtn} onClick={() => setEditing(u)}>Edit</button>
                                    <button style={dangerBtn} onClick={() => dispatch(deleteUser(u.id))}>Delete</button>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

const listHead = {
    display: 'flex', alignItems: 'center', gap: 8, padding: 12, borderRadius: 10,
    background: '#f9fafb', border: '1px solid #eee', fontSize: 13, color: '#6b7280'
}
const row = {
    display: 'flex', alignItems: 'center', gap: 8, padding: 12, borderRadius: 10, border: '1px solid #eee'
}
const linkBtn = {
    marginTop: 8, background: 'transparent', border: 'none', color: '#2563eb', cursor: 'pointer'
}
const baseBtn = {
    padding: '8px 12px', borderRadius: 10, cursor: 'pointer', border: '1px solid #e5e7eb'
}
const secondaryBtn = { ...baseBtn, background: '#f3f4f6' }
const dangerBtn = { ...baseBtn, background: '#fee2e2', borderColor: '#fecaca' }
