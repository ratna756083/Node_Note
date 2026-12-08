// const fs=require("fs")

//file opreation in Asyncchronus way:
//1.using callback function:
//create:
// fs.writeFile("./hello.txt","i am from hello override",(err)=>{
//     if(err) throw err
//     console.log("file created")
// })

//? append:
// fs.appendFile("./hello.txt","i am overriding the data",(err)=>{
//     if(err) throw err
//     console.log("file created")
// })

//? read
// fs.readFile("./hello.txt","utf-8",(err,data)=>{
//     if(err) throw err
//     console.log(data)
// })

//? delete

// fs.unlink("./text.tx",(err)=>{
//     // if(err) throw err            //if don't throw any err then it runs the code where in code is incorrect
//     console.log("file deleted")
// })


// fs.rename("./hello","./baby.txt",()=>{
//     console.log("file renamed")
// })

//?2.using async and await
const fs=require("fs").promises

//create
// let createFile=async()=>{
//     await fs.writeFile("./async.txt","i am from async")
//     console.log("file created")
// }
// createFile()

//read
// let readFile=async()=>{
//     const data=await fs.readFile("./async.txt","utf-8")
//     console.log(data)
// }
// readFile()

//rename
// let renameFile=async()=>{
//     await fs.rename("./async.txt","./renameasync.txt")
//     console.log("renamed file")
// }
// renameFile()

//append
// let appendFile=async()=>{
//     await fs.appendFile("./renameasync.txt","i am override")
//     console.log("appended")
// }
// appendFile()

//delete
// let deleteFile=async()=>{
//     await fs.unlink("./baby.txt")
//     console.log("file deleted")
// }
// deleteFile()

