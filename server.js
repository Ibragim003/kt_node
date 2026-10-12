const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/Book");

const PORT = 5000;

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/books")
  .then(() => {
    console.log("Успешное подключение к БД");
  })
  .catch((error) => {
    console.log("Ошибка при подключении к БД: " + error);
  });

app.get("/books", async (req, res) => {
  try {
    const items = await Book.find();
    res.json(items);
    console.log(items);
  } catch (error) {
    console.log("Ошибка при получении книг: " + error);
  }
});

app.post("/addbook", async (req, res) => {
  const { title, description, price } = req.body;
  const newItem = await Book.create({
    title,
    description,
    price,
  });

  await newItem.save();
  res.send("Книга успешно добавлена!");
});


app.patch('/book/:id' , async (req , res)=>{
    try{
   const {id} = req.params
   const {title , description , price} = req.body

   const updateItem = await Book.findByIdAndUpdate(id , {   // найди по айди и измени
    title,
     description,
      price,
    });
   

    if(!updateItem){
        res.send("Такая книга не существует!")
    }



    res.send("Данные успешно изменены!");
} catch (error){
    console.log("Ошибка, не удалось выполнить комнаду:" + error);
    
}

})





app.put("/book/:id", async (req , res)=>{
    try{
        const {id} = req.params
        const {title , description , price} = req.body
        const updateItem = await Book.findByIdAndUpdate(id , {title , description , price})

    }catch(error){

    }

    
})


app.delete("/deletebook/:id" , async (req , res)=>{
    try{
        const {id} = req.params
        console.log(id);
        
        const item = await Book.findByIdAndDelete(id)
        res.send("Книга успешно удалена!")
    }catch(error){
        console.log("Ошибка при удалении книги: " + error);
        
    }
})

app.listen(PORT, () => {
  console.log("Сервер успешно запущен на порту: " + PORT);
});
