const express =require('express');
const app = express();
const user=require("./MOCK_DATA.json");

const PORT= 8000;

app.get("/users",(req , res) => {
   const html = `<ul>
    ${user.map(user => `<li> ${user.first_name} - ${user.last_name}</li>`).join("")}
</ul>`;
 res.send(html);
});

//REST api
app.get("/",(req , res) => {
    return res.send("hello world");
});

app.get("/api/user/:id",(req , res) => {
    const id= Number(req.params.id);
    const users=user.find((user)=> user.id===id);
    return res.json(users);
});

app.get("/api/user",(req , res) => {
    return res.json(user);
});

app.listen(PORT,()=> console.log("server started"));