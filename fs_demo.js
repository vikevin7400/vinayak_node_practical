const fs = require('fs');

// fs.readFile("text.txt",(err,data)=>{
//     if (err) {
//         console.log(err);
        
//     }
//     else{
//         console.log(data.toString());
        
//     }
// })


// fs.writeFile("text1.txt","hello vinayak!",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log("data fetch");
        
//     }
// })

// fs.appendFile("text1.txt","/n welcome",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log("data fetch");
        
//     }
// })


// fs.unlink("text1.txt",(err,data)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log(data);
        
//     }
// })


// fs.mkdir("flder1",(err,data)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log(data);
        
//     }
// })

fs.rmdir("flder1",(err,data)=>{
    if (condition) {
        console.log(err);
        
    } else {
        console.log(data);
        
    }
})