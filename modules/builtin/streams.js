const fs=require("fs")

//?readable Stream
// const info=fs.createReadStream("./hello.txt","utf-8")
//?events
// info.on("data",(val)=>{
//   console.log(val)
// })

// info.on("error",err=>{
//    if (err) throw err
// })
// info.on("close",()=>{
//     console.log("event closed")
// })

//? writeable stream
//fs.WriteStream("./stream.txt")
//fs.WriteStream("./stream.txt").write("i am from write stream")


//? Duplex Stream
fs.createReadStream("./hello.txt").pipe(fs.createWriteStream("./stream.txt"))

//?Buffer:
  //It is a class
  //temporary storage 