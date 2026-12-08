const fs=require("fs")
// fs.writeFileSync("./pela.txt","i am from pela")
// let data=fs.readFileSync("./pela.txt","utf-8")
// console.log(data)
// fs.appendFileSync("./pela.txt","override")

// fs.renameSync("./pela.txt","./haula.txt")

// fs.unlinkSync("./haula.txt")

//asyns

// fs.writeFile("./pela.txt","i am from pela",(err)=>{
//     if (err) throw err
// })
// fs.readFile("./pela.txt","utf-8",(err,data)=>{
//     console.log(data)
// })

// fs.appendFile("./pela.txt","override",(err)=>{
//     if (err) throw err
// })
// fs.unlink("./pela.txt",(err)=>{
//     if(err) throw err
// })


//by async await

//  const fs=require("fs").promises

// const createFile=async()=>{
    
// await fs.writeFile("./pela.txt","i am from pela",)
// }
// createFile()

// let readFile=async ()=>{
//   const data=  await fs.readFile("./pela.txt","utf-8")
//   console.log(data)
// }
// readFile()

// let deleteFile=async ()=>{
//     await fs.unlink("./pela.txt")
// }
// deleteFile()

// const info=fs.createReadStream("./pela.txt","utf-8")

// info.on("data",(data)=>{
//     console.log(data)
// })
// info.on("error",(err)=>{
//     console.log(err)
// })
// info.on("close",()=>{
//     console.log("event closed")
// })

fs.WriteStream("./stream.txt")
fs.WriteStream("./stream.txt").write("i am from write stream")
//duplex

fs.createReadStream("./pela.txt","utf-8").pipe(fs.createWriteStream("./stream.txt"))
fs.WriteStream("./fhhf").write("ff")
