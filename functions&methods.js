// function myFuncton(){
//     console.log("hello");
//     console.log("my");
// };
// myFuncton();
// myFuncton();

// function myFuncton(msg,n){
//     console.log(msg);
// }
// myFuncton("i love js",100);

// function sum(a,b){
//     s=a+b;
//     return s;
// }
// let val=sum(3,4);
// console.log(val);

//arrow function
// function sum(a,b){
//     return a+b;
// }
// const arrowSum=(a,b)=>{
//     console.log(a+b);
// };

//multiplication
// function mul(a,b){
//     return a*b;
// } 
// const arrowMul=(a,b)=>{
//     console.log(a*b);
// }
//q create a function using the function keyword that tskes string as an argument & return the number of vowels as strings
function countVowels(str){
    let count=0;
    for(const char of str){
        if (char==="a"|| char==="e"||char==="i"||char==="o"||char==="u")
    {  
         count++;
    }
}
     return count;
    }

    //arrow fuction for same question

  