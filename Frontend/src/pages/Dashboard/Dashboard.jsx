import './Dashboard.css'
import { useEffect, useState } from 'react'

function Dashboard() {


    const [editingId, setEditingId] = useState(null)

    const [usuarios, setUsuarios] = useState([])

    const [form, setForm] = useState({
        nome: "",
        email: "",
        profissão: ""
    })



    const loadUsuarios = async () => {

        try {
            const response = await fetch('http://localhost:3000/usuarios')
            if (!response.ok) {
                throw new Error('Erro ao carregar usuarios')
            }

            const data = await response.json()
            setUsuarios(data)
        } catch (error) {
            console.log(error);
        }
    }



    const handleCreate = async (e) => {
        if (e) e.preventDefault()
        if (!form.nome || !form.email || !form.profissão) {
            alert('Preencha todos os campos ')
            return
        }


        try {
            const response = await fetch('http://localhost:3000/usuarios', {
                method: "POST",
                headers: { 'Content-type': "application/json" },
                body: JSON.stringify(form)
            })
            if (!response.ok) {
                throw new Error('Não foi possivel salvar os dados')
            }
            setForm({
                nome: "",
                email: '',
                profissão: ""
            })

            loadUsuarios()

        } catch (error) {
            console.log(error);
        }
    }



    const handleEdit = (user) => {
        setForm({
            nome: user.nome,
            email: user.email,
            profissão: user.profissão
        })

        setEditingId(user.id)


    }
    const handleSaveUpdate = async () => {

        if (!form.nome || !form.email || !form.profissão) {
            alert('preencha todos os campos ')
            return
        }

        try {
            const response = await fetch(`http://localhost:3000/usuarios/${editingId}`, {
                method: "PUT",
                headers: { 'Content-type': "application/json" },
                body: JSON.stringify(form)
            })
            if (!response.ok) {
                throw new Error('Erro ao atualizar')
            }

            setForm({
                nome: "",
                email: "",
                profissão: ""
            })

            setEditingId(null)

            loadUsuarios()


        } catch (error) {
            console.log(error);

        }
    }


    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:3000/usuarios/${id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                throw new Error('Não foi possivel deletar o usuario')
            }

            loadUsuarios()


        } catch (error) {
            console.log(error);


        }

    }


    useEffect(() => {
        loadUsuarios()
    }, [])



    return (
        <div className='container'>

            <div className='form-container'>
                <h1 className='form-title'>Adicione suas informações</h1>

                <form className='form' onSubmit={(e) => e.preventDefault()}>

                    <input
                        type="text"
                        placeholder='Digite seu nome..'
                        value={form.nome}
                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    />

                    <input
                        type='email'
                        placeholder='Digite seu email..'
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />

                    <input
                        type="text"
                        placeholder='Digite sua profissão..'
                        value={form.profissão}
                        onChange={(e) => setForm({ ...form, profissão: e.target.value })}
                    />

                    <button type="submit" className={editingId ? "update-btn" : "add-btn"}
                        onClick={editingId ? handleSaveUpdate : handleCreate}>
                        {editingId ? "Atualizar" : "Adicionar"}
                    </button>

                </form>
            </div>


            <div className='container-table'>
                <table className='table'>

                    <thead className='table-head'>
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Profissão</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody className='table-body'>
                        {usuarios.map((user) => (
                            <tr key={user.id}>
                                <td>{user.nome}</td>
                                <td>{user.email}</td>
                                <td>{user.profissão}</td>
                                <td>
                                    <button
                                        className='put'
                                        onClick={() => handleEdit(user)}
                                    >
                                        Atualizar
                                    </button>
                                    <button
                                        className='dell'
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    )
}

export default Dashboard