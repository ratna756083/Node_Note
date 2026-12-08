console.log("start")
setImmediate(()=>console.log("immediate 3"))
queueMicrotask(()=>console.log("queue Microtask 3"))
process.nextTick(()=>console.log("Nexttick 1"))
setTimeout(()=>{
    console.log("timeout 1")
},1000)
setImmediate(()=>console.log("immediate 2"))
queueMicrotask(()=>console.log("queue Microtask 2"))
console.log("moiddle")
Promise.reject("Promise Rejected").catch(err=>console.log(err))
process.nextTick(()=>console.log("Nexttick 2"))
setTimeout(()=>{
    console.log("timeout 2")
})
queueMicrotask(()=>console.log("queue Microtask 4"))
console.log("end")
Promise.resolve("Promise Resolved").catch(err=>console.log(err))
process.nextTick(()=>console.log("Nexttick 3"))
queueMicrotask(()=>console.log("queue Microtask 1"))
setImmediate(()=>console.log("immediate 1"))

fetch("https://fakestoreapi.com/products")
.then((data)=>console.log("data fatched"))
.catch((err)=>console.log(err))

process.nextTick(()=>{
    console.log("nextTick 4")
    process.nextTick(()=>{
        console.log("nextTick 5")
    })
})
process.nextTick(()=>{
    console.log("nextTick 6")
    process.nextTick(()=>{
        console.log("nextTick 7")
    })
})
//-->Priority
//? Synchronous>>>nextTick>>>Promises/Queue Microtask>>>Settimeout(0 delay)>>> SetImmediate()>>>fetch()