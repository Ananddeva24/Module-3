export default function UserCard({ user }) {
    const name = `${user.name?.firstname ?? ''} ${user.name?.lastname ?? ''}`.trim() || '—'
    const email = user.email || '—'
    const phone = user.phone || '—'
    const address = [user.address?.number, user.address?.street, user.address?.city]
        .filter(Boolean)
        .join(', ')


    return (
        <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={avatar}>{name.charAt(0) || '?'}</div>
                <div>
                    <div style={{ fontWeight: 700 }}>{name}</div>
                    <div style={{ fontSize: 13, color: '#555' }}>{email}</div>
                </div>
            </div>
            <div style={{ marginTop: 10, fontSize: 14 }}>
                <div><strong>Phone:</strong> {phone}</div>
                <div><strong>Address:</strong> {address || '—'}</div>
            </div>
        </div>
    )
}


const card = {
    border: '1px solid #eee',
    borderRadius: 16,
    padding: 16,
    background: '#fff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
}
const avatar = {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: 'grid',
    placeItems: 'center',
    fontWeight: 800,
    background: '#f3f4f6'
}