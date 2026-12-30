const f=require("fs");
console.log("data1");
console.log("data2");

f.writeFileSync("reema.txt","hello everyone");

// f.appendFileSync("reema.txt","\nupdated data"); //for adding data in existing file
f.unlinkSync("reema.txt");  //it is use to delete some file
const data=f.readFileSync("reema.txt", "utf-8");
console.log(data);
console.log("data3");
console.log("data4");