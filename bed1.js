


    function example(){
        console.log("Hi")
    }
    const example1 = ()=>{
        console.log("Hello")
    }

console.log("A")
setTimeout(example,2000) 
setTimeout(example1,0)
console.log("C")

const promise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log(1);
    },2)
})

promise.then(re=>{console.log(res)})
.catch(err=>console.log(err))