const fs = require('fs');

fs.writeFileSync("./ds-b.txt","hello ABES COLLEGE STUDENTS");
fs.writeFileSync("./ABES.txt","HI ABES COLLEGE");

const result = fs.readFileSync("./ABES.txt","utf-8");
console.log(result);

fs.readFile("./ds-b.txt","utf-8",(err,data)=>{
  if(err){
    console.log("Error",err);
  } else {
    console.log(data);
  }
});

fs.appendFile("./ABES.txt"," atishay",(err)=>{
  if(err){
    console.log("Error",err);
  } else {
    console.log("Data appended successfully");
  }
});
fs.cpSync("./ABES.txt","./a1.txt");
fs.cp("./ABES.txt","./ds-b.txt",()=>{});
// fs.unlinkSync("./ABES.txt");
fs.unlink("./ABES.txt",(err)=>{
  if(err){
    console.log("Error");
  }
  else{
    console.log("Deleted succesfully");
  }
})
