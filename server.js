const express =
require("express");

const cors =
require("cors");

const db =
require("./db");

const app =
express();

app.use(cors());

app.use(express.json());

app.use(
express.static(
"public"
)
);

/* GET */

app.get(
"/habits",
(req,res)=>{

db.query(

"SELECT * FROM habits",

(resultErr,data)=>{

if(resultErr)
return res.send(
resultErr
);

res.send(
data
);

}

);

}
);

/* ADD */

app.post(
"/habits",
(req,res)=>{

const {
habit_name
}
=
req.body;

db.query(

"INSERT INTO habits(habit_name) VALUES(?)",

[habit_name],

(err)=>{

if(err)
return res.send(
err
);

res.send(
"Added"
);

}

);

}
);

/* UPDATE */

app.put(
"/habits/:id",

(req,res)=>{

db.query(

"UPDATE habits SET completed=!completed WHERE id=?",

[
req.params.id
],

(err)=>{

if(err)
return res.send(
err
);

res.send(
"Updated"
);

}

);

}
);

/* DELETE */

app.delete(
"/habits/:id",

(req,res)=>{

db.query(

"DELETE FROM habits WHERE id=?",

[
req.params.id
],

(err)=>{

if(err)
return res.send(
err
);

res.send(
"Deleted"
);

}

);

}
);

app.listen(
3000,
()=>{

console.log(
"http://localhost:3000"
);

}
);