import express from "express"
import { PrismaClient } from "./generated/prisma/client.js"
import cors from "cors"



const app = express()
app.use(express.json())
app.use(cors())

const prisma = new PrismaClient()

app.get('/usuarios', async (req, res) =>{
    const users = await prisma.user.findMany()
    

res.status(200).json(users)
})

app.post('/usuarios', async (req,res) =>{
    const users = await prisma.user.create({
        data:{
            name:req.body.name, 
            age:Number(req.body.age),
            email:req.body.email
        }
    })
    console.log(users)

    res.status(201).json(users)
})
app.put('/usuarios/:id', async (req,res) =>{
    const user = await prisma.user.update({
        
        where: {
            id: req.params.id
        },
        data:{
            name:req.body.name, 
            age:req.body.age,
            email:req.body.email
        }
      
    })
    res.status(201).json(user)

})
app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where:{
            id: req.params.id,
        },
    })
    res.status(200).json({mensage:"Usuario deletado com sucesso "})
})
app.listen(3000)


// Nome de usuario mongoDB: tiagoribeiro3011_db_user
// Senha:9qN8vzch59eaHAY5