//? path:

const path=require("path")

console.log(path)

console.log(__filename)
console.log(__dirname)

console.log(path.basename(__filename));
console.log(path.basename(__dirname))

//console.log(path.extname(_filename))
//console.log(path.extname(_dirname))

console.log(path.isAbsolute(__filename))
console.log(path.isAbsolute(__dirname))

console.log(path.isAbsolute("./builtin/path.js"))  //it is return  booolean type

console.log(path.parse(__filename))  //parse is  convert string into object
console.log(path.parse(__dirname))

console.log(path.format(path.parse(__dirname)))  //format is convert into object to string
console.log(path.format(path.parse(__filename)))


console.log(path.join(__dirname,'f1','f2','f3'))
console.log(path.join(__filename,'jsp.txt'))


console.log(path.resolve(__dirname,'/f1','/f2','f3'));  //it is same as join but when '/' having in which directry only show the current directry
console.log(path.resolve(__filename,"/jsp.text"))







