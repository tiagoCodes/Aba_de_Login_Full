import DefaultTitle from "../../components/Title"
import DefaultButton from "../../components/Button"
import DefaultHeader from "../../components/Header"
import { Container } from "../Home/styles"
import { Box, BigBox } from "./styles"
import api from "../../services/api"
import { useEffect, useState } from "react"
import Bin from '../../assets/trash.svg'

const Lixeira = <img src={Bin}/>

function ListUsers() {
    const [users, setUsers] = useState([])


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
                <DefaultTitle style={{margin: "50px" }}>Usuários Cadastrados</DefaultTitle>
            </div>

            <BigBox >

                {users.map((user) => (

                    <Box key={user.id}>
                        <div>
                        <p style={{fontSize:"30px", fontWeight:700}}>{user.name} </p>
                        <p style={{fontWeight:"100"}}>{user.email}</p>
                        <p style={{fontWeight:"100"}}>{user.age}</p>
                        </div>
                       <span>{Lixeira}</span> 
                    </Box>
                ))}

            </BigBox>
            <DefaultButton style={{margin: "50px" }}> Cadastrar Usuário</DefaultButton>

        </Container>

    )
}
export default ListUsers