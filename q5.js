const fs = require('fs');
// fs.writeFile("student.txt","Students records names: \t shubham  ",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log("data fetch");
        
//     }
// })

fs.readFile("student.txt",(err,data)=>{
    if (err) {
        console.log(err);
        
    }
    else{
        console.log(data.toString());
        
    }
})