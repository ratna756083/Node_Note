//?url: Uniform Reasource Locator
const {URL}=require("url")

let myurl=new URL("http://localhost:5000/user?username=abc&password=abcd@123")

console.log(myurl)
console.log(myurl.searchParams)
console.log(myurl.searchParams.get('username'))
console.log(myurl.searchParams.get('password'))
console.log(myurl.protocol)
console.log(myurl.pathname)