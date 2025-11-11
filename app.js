import  express from "express";
const PORT = 8000;
const app = express()









app.get("/" , (req , res) => {
    res.json({
        ok : "true"
    })
})


app.listen(PORT , () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
})