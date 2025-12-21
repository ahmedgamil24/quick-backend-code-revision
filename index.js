require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = process.env.PORT;

const Article = require("./models/Article");

app.use(express.json())

mongoose.connect(process.env.DB_URL)
.then(()=>{
    console.log("database connected successfully");
}).catch((error)=>{
    console.log("error with connecting with the DB", error);
})

// Get data 
app.get("/", (req, res)=>{
    res.send("Hello World")
})

// Get data through params
// app.get("/:first/:last", (req, res) =>{
//     console.log(req.params)
//     res.send(+req.params.first + +req.params.last)
// })

// Get data through body
// app.get("/", (req, res) =>{
//     console.log(req.body)
//     res.send(req.body.name)
// })

// Get data through query
// app.get("/", (req, res) =>{
//     console.log(req.query)
//     res.send(req.query.age)
// })

app.post("/addComment", (req, res)=>{
    res.send("comment added")
})

app.put("/putNew", (req, res)=>{
    res.send("new putted")
})

app.delete("/delete", (req, res)=>{
    res.send("deleted")
})


// Articles Endpoints 

// app.post("/articles", async (req, res) => {
//     const newArticle = new Article;
    
//     const articleTitle = req.body.articleTitle
//     const articleBody = req.body.articleBody

//     newArticle.title = articleTitle
//     newArticle.body = articleBody
//     newArticle.numberOfLikes = "0";
//     await newArticle.save();

//     res.json(newArticle);
// })

// Articles Endpoints 

app.post("/articles", async (req, res) => {
    const newArticle = new Article;
    
    const articleTitle = req.body.articleTitle
    const articleBody = req.body.articleBody

    newArticle.title = articleTitle
    newArticle.body = articleBody
    newArticle.numberOfLikes = "0";
    await newArticle.save();

    res.json(newArticle);
})

app.get("/articles", async (req, res)=> {
    const articles = await Article.find();
    res.json(articles)
})

app.get("/articles/:articleId", async (req, res)=>{
    const id = req.params.articleId;
    try {
        const specificArticle = await Article.findById(id);
        res.json(specificArticle);
        return;
    } catch (error) {
        console.log("error while reading article of id ", id);
        return res.send("error");
    }

})

app.delete("/articles/:articleId", async (req, res) =>{
    const id = req.params.articleId;
    try {
        const specificArticle = await Article.findByIdAndDelete(id);
        res.json(specificArticle)
    } catch (error) {
        return res.json(error)
    }
})

app.get("/showArticles", async (req, res)=>{
    const articles = await Article.find();

    res.render("articles.ejs", {
        allArticles: articles
    })
})

app.listen(port, ()=>{
    console.log(`app listening on port ${port}`);
})