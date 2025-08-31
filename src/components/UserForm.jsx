import { useEffect, useState } from 'react'


const empty = { firstname: '', lastname: '', email: '', phone: '' }


export default function UserForm({ onSubmit, initial }) {
    const [form, setForm] = useState(initial || empty)


    useEffect(() => {
        setForm(initial || empty)
    }, [initial])


    const handle = (e) => {
        const { name, value } = e.target
        setForm((f) => ({ ...f, [name]: value }))
    }


    const submit = (e) => {
        e.preventDefault()
        if (!form.firstname?.trim() || !form.email?.trim()) return
        onSubmit(form)
        setForm(empty)
    }


    return (
        <form onSubmit={submit} style={formBox}>
            <div style={row}>
                <label style={label}>First Name*</label>
                <input name="firstname" value={form.firstname} onChange={handle} style={input} placeholder="John" />
            </div>
            <div style={row}>
                <label style={label}>Last Name</label>
                <input name="lastname" value={form.lastname} onChange={handle} style={input} placeholder="Doe" />
            </div>
            <div style={row}>
                <label style={label}>Email*</label>
                <input name="email" value={form.email} onChange={handle} style={input} placeholder="john@doe.com" />
            </div>
            <div style={row}>
                <label style={label}>Phone</label>
                <input name="phone" value={form.phone} onChange={handle} style={input} placeholder="98765 43210" />
            </div>
            <button type="submit" style={btn}>{initial ? 'Update' : 'Add'} User</button>
        </form>
    )
}


const formBox = { display: 'grid', gap: 10, padding: 12, border: '1px solid #eee', borderRadius: 12 }
const row = { display: 'grid', gap: 6 }
const label = { fontSize: 13, color: '#374151' }
const input = { padding: '10px 12px', borderRadius: 10, border: '1px solid #e5e7eb' }
const btn = { padding: '10px 14px', borderRadius: 10, border: '1px solid #111', background: '#111', color: '#fff', cursor: 'pointer' }