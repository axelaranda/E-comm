"use client"
import { useAuth } from "../context/AuthContext"

const Dashboard = () => {
    const {dataUser} = useAuth()

    return (
        <div>
            <section>
                <p>Nombre: {dataUser?.user.name}</p>
                <p>Teléfono: {dataUser?.user.phone}</p>
                <p>Email: {dataUser?.user.email}</p>
            </section>
        </div>
    )
}

export default Dashboard

