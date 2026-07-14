import styled from "styled-components";


export const Box = styled.div`

border-radius: 15px;
width: 40vw;
height:9vh;
max-width: 400px;
background-color:#263157;
padding: 10px;
color: white;
display: flex;
justify-content: space-between; /* conteúdo à esquerda, lixeira à direita */
align-items: center;  

div{
    width: 30vw;
}
`
export const Butoon = styled.button`
border-radius: 10px;
cursor: pointer;

&:hover{
    opacity:0.8 ;
}
&:active{
    opacity: 0.5;
}

`

export const BigBox = styled.div`

display: grid;
grid-template-columns: 1fr 1fr; /* duas colunas iguais */
gap: 10px; /* espaço entre os itens */
justify-items: center;    /* centraliza cada item na célula */
`

export const AvatarUsers = styled.img`
height: 80px;
`