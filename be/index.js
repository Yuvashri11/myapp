import dotenv from "dotenv";
dotenv.config()
import express from "express";
import { Pool } from "pg";
const app=express()
import cors from "cors";
app.use(express.json())
app.use(cors())

// const client=new Pool({
//     user:process.env.DB_USER,
//     password:process.env.DB_PASSWORD,
//     host:process.env.DB_HOST,
//     database:process.env.DB_NAME,
//     port:process.env.DB_PORT    
// })
const client = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
})
app.get("/users",async function(req,res){
    try{
        const  resp=await client.query("select * from users")
    res.json(resp.rows)
    }
    catch(err){
        res.json({message:err.message})
    }
})
app.post("/users",async function(req,res){
    const {name,email}=req.body
    try{
        const resp=await client.query("INSERT INTO users(name,email) values ($1,$2)",[name,email])
        res.json({message:"User created successfully"})
    }
    catch(err){
        res.json({message:err.message})
    }
})
app.delete("/users/:id",async function(req,res){
    const {id}=req.params
    try{
        const resp=await client.query("DELETE FROM users where id=$1",[id])
        res.json({message:"User deleted successfully"})
    }
    catch(err){
        res.json({message:err.message})
    }
})
async function createTable() {
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE
      )
    `)

    console.log("Users table created")
  } catch (err) {
    console.log(err.message)
  }
}

createTable()
app.listen(3000)