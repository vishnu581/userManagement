// function hello(){
//     let check = new Promise((resolve,rejcet)=>{
//          check = "goof"
//        setTimeout(()=>{

//         resolve("hello")

//        },5000)



//     })
//     return check
// }


// console.log(hello.getStatus())


// hello().then((data)=>{
//     console.log(data);
    
// }).catch((err)=>{
//     console.log(err);
    
// })



//  function hello(one , two){
//     two()

//     console.log("Hello "+one +"value ")
// }


// let x = function(){
//     setTimeout(()=>{

//          console.log("vishnu")
//      },5000)

// return 5000

//     }

// hello(1,x)



// function name (hello,word){

   

//     console.log("1st");

//     word(hello())

//     console.log("last");
    
    



// }

// function vishnu(){
    
// setTimeout(() => {
//     console.log("5 min");
    
// }, 5000);
// }

// function vishnu1(){
    
// setTimeout(() => {
//     console.log("7 min");
    
// }, 5000);
// }


// name(vishnu1,vishnu)



// const http = require('http')


// http.createServer((req,res)=>{


//     console.log("server is running");
    

//     res.write('hello world')
//     res.end()


// }).listen(3000)


// function drawCat() {
//   console.log(" /\\_/\\");
//   console.log("( o.o )");
//   console.log(" > ^ <");
// }

// drawCat();



// const express = require('express')

// const app = express()


// app.listen(3000,function(req,res){
   
 

// })

// app.get('/home',(req,res)=>{

//     res.write('hello')
//     res.end()

// })



// app.get('/',(req,res)=>{

//     res.write('hello home')
//     res.end()

// })

// app.get('/home/:id',(req,res)=>{
//     const id  = req.params.id
//     res.send('hello home'+id)


// })


// console.log("starrt");
  


// let promise = hello()


// promise.then((resolve,reject)=>{
//     resolve("the value "+)
// })




// function hello(data){
//     setTimeout(() => {
//         console.log("hello");
        
//     }, 3000);
//     return data+100
// }




// hello(3).then((data)=>{
//     console.log("data"+data)
// }).catch(error => {
//     console.error(error); // Runs if rejected
//   });



 
//  function hello(i){
//   let x = new Promise ((reject,resolve)=>{
//        setTimeout(() => {
//         console.log("function");
//         resolve(i+10)
        
//     },5000);
//   })
//   console.log(x);

//   setTimeout(() => {
//     console.log(x);
    
//   },8000);
  
  
  
  
//   return x
//  }



// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//   res.send('Hello from Node.js and Express!');
// });

// app.listen(3000, () => {
//   console.log('Server is running on port 3000');
// });



// const cart = 'shoes'

// const promise = createor(cart)

// console.log('started')

// promise.then(function (data){
// console.log(data);

// } )

// function createor(){
//   const pr = new Promise (function (resolve ,reject){

//     setTimeout(() => {
//         resolve('data')
//     }, 5000);


//     setTimeout(() => {
//         console.log(pr);
        
//     }, 3000);

//         setTimeout(() => {
//         console.log(pr);
        
//     }, 8000);

   
    

  
//   })
//  console.log(pr);
//   return pr
// }



const express = require('express')
const app = express()

app.get('/',(req,res)=>{
    res.send("Hello")
})

app.listen(3000,()=>{

    console.log("sever server startd at : http://localhost:3000")
})




co
