// Install Express
require('dotenv').config();
// Requir Express
const express = require("express");
// Require Mongoose 
const mongoose = require("mongoose");

const Todo = require("./model/Todo");

// Use Express
const app = express();
app.use(express.json());
// Create DB Connection
async function dbConnection() {
    try{
        await mongoose.connect(process.env.DB_URL)
        console.log("DB connected");
    } catch(error){
        console.log(error);
    }
}
dbConnection();

// Create Port 
const port = process.env.PORT || 8000;




app.post("/api/todo", async (req, res) => {
    try{
        const todo = await Todo.create(req.body)
        res.json({
            success:true,
            msq: "Done Create TO-DO",
            data: todo,
        });

       
    } catch (error) {
        console.log("error");
        
    }
    
});

app.get("/api/todo", async(req, res) => {
    try{

         const todo = await Todo.find().populate("todo", "title")

        res.json({
            data: todo,
        });


    } catch(error) {
        console.log("error");
    }
    

});


// Listen Server & run server
app.listen(port, () => {
    console.log(`Server Is Running ${port}`);
})

