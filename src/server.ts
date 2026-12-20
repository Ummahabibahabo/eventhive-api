import express, { type Application, type Request, type Response } from "express"
const app:Application = express()
const port = 8000

app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`The server is running successfully on port ${port}`)
})