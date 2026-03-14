import express from 'express'
import routes from './routes/index.js'
import cors  from 'cors'

const app = express();

app.use(cors())

app.use(express.json())

app.use("/api/",routes)

app.use((req,res)=>{
    res.status(404).json({error:"Not found"})
})
export default app