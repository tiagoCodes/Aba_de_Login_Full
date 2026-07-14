import DefaultTitle from "../../components/Title"
import DefaultButton from "../../components/Button"
import DefaultHeader from "../../components/Header"
import { Container } from "../Home/styles"
import { Box, BigBox, AvatarUsers, Butoon } from "./styles"
import api from "../../services/api"
import { useEffect, useState } from "react"
import Bin from '../../assets/trash.svg'
import { useNavigate } from 'react-router-dom'
const Lixeira = <img src={Bin} />

function ListUsers() {
    const [users, setUsers] = useState([])
    const navgate = useNavigate()

        async function deleteUsers(id) {
            await api.delete(`/usuarios/${id}`)
            const updateUser = users.filter(user => user.id !== id )
            setUsers(updateUser)
        }



useEffect(() => {
    async function getUsers() {
        const { data } = await api.get('/usuarios')
        setUsers(data)
    }
    getUsers()

}, [])



return (
    <Container>

        <DefaultHeader></DefaultHeader>

        <div>
            <DefaultTitle style={{ margin: "50px" }}>Usuários Cadastrados</DefaultTitle>
        </div>

        <BigBox >

            {users.map((user) => (

                <Box key={user.id}>
                    <AvatarUsers
                        src={`https://api.dicebear.com/10.x/big-ears/svg?seed=${user.id}`}
                        alt="avatar">

                    </AvatarUsers>
                    <div>
                        <p style={{ fontSize: "30px", fontWeight: 700 }}>{user.name} </p>
                        <p style={{ fontWeight: "100" }}>{user.email}</p>
                        <p style={{ fontWeight: "100" }}>{user.age}</p>
                    </div>

                    <Butoon onClick={() => deleteUsers(user.id)}>{Lixeira}</Butoon>
                </Box>
            ))}

        </BigBox>
        <DefaultButton onClick={() => navgate('/')} style={{ margin: "50px" }}> Ver LIsta de Usuários </DefaultButton>

    </Container>

)
}
export default ListUsers