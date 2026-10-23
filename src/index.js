require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const app = express();
app.use(express.json());

app.get('/', (req,res)=>{res.json({message:"Learn-to-Learn API Running 🚀",founder:"Yubu"})});
app.get('/health',(req,res)=>{res.json({status:"OK",role:"SUPER_ADMIN ready"})});

app.post('/institutions', async (req,res)=>{
 try{
  const {name,slug}=req.body;
  const inst=await prisma.institution.create({data:{name,slug}});
  res.json({success:true,institution:inst});
 }catch(e){res.status(400).json({success:false,error:e.message})}
});

app.get('/institutions', async (req,res)=>{
 const list=await prisma.institution.findMany();
 res.json(list);
});

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log(`🚀 API running on ${PORT}`));
