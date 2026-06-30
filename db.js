const mysql =
require("mysql2");

const db =
mysql.createConnection({

host:"localhost",

user:"root",

password:"12345",

database:"habit"

});

db.connect((err)=>{

if(err){

console.log(err);

return;

}

console.log(
"MySQL Connected"
);

});

module.exports=db;