//?create file
const file=require("fs")

//file.writeFileSync("./demo.txt","hello from demo")
// file.writeFileSync("./demo.txt","hello from demo override")//it overrides the previous data

//file.appendFileSync("./pela.txt","i from pela")
// file.appendFileSync("./pela.txt","i from pela override")

//?read file
//const data=file.readFileSync("./demo.txt","utf-8")//utf-->unicode transmission format
//console.log(data)
//?update:
//file.renameSync("./demo.txt","./text.txt")

//? delete:
file.unlinkSync("./pela.txt")


