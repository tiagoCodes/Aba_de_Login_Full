import { useState } from 'react'
import { useRef } from 'react'  // biblioteca utilizada para captar os dados do suario
import { Form, ContainerInput, Input, Container, InputLabel } from './styles'
import api from '../../services/api'
import DefaultButton from '../../components/Button'
import DefaultTitle from '../../components/Title'
import DefaultHeader from '../../components/Header'
import {useNavigate} from 'react-router-dom'




function Home() {

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()
  const navigate = useNavigate()
  
  async function NewUserRegistration() {
    const Data = await api.post('/usuarios', {
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
      email: inputEmail.current.value
    })
    console.log(Data)
  }


  return (
    <Container>
      <DefaultHeader></DefaultHeader>


      <Form>
        <DefaultTitle>
          Cadastro Usuário !
        </DefaultTitle>

        <ContainerInput>

          <div>
            <InputLabel>
              Nome<span> *</span>
            </InputLabel>
            <Input type='text' placeholder='Nome do Usuário' ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade<span> *</span>
            </InputLabel>
            <Input type='number' placeholder='Idade do Usuário' ref={inputAge} />
          </div>

        </ContainerInput>


        <div style={{ width: '100%' }}>
          <InputLabel>
            E-mail<span> *</span>
          </InputLabel>
          <Input type='email' placeholder='E-mail do usuário' ref={inputEmail} />
        </div>

        <DefaultButton type='button' onClick={NewUserRegistration} thema = "primary"> Cadastrar Usuário</DefaultButton>
      </Form>

      <DefaultButton type='button' onClick ={() => navigate('/lista-de-usuarios')} > Usuários Cadastrado</DefaultButton>

    </Container>

  )
}

export default Home
