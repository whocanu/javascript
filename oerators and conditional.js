 //comments
 /*this code print hello
 world*/
console.log("hello world");
//arithmetic operator
// let a=3;
// let b=4;
// console.log("a=",a,"b=",b);
// console.log(a,b);
// let c=a-b;
// console.log("a-b",c);
// console.log("a + b =",a+b) ;
// console.log("multiplication is",a*b);
// console.log("a%b=",a%b);
// console.log("exponentiation",a**b);

//uniary operator,increment,decrement
// ++a;//pre increment
// console.log(a);
// b--;//post decrement
// console.log(b);


//asignment operator
// let a=3;
// let b=4;
// console.log("a=",a,"b=",b);
// a**=4;
// console.log(a);  

//comparison operator
// let a=3;
// let b=3;
// console.log(a==b);
// console.log(a!=b);
//strict version(===) seperates by using data types.
// let a=3;
// let b=4;
// console.log(a===b);

//logical  operator (if both condition is true then answers true )
//logical and (if both condition is true then answers true )
// let a=5;
// let b=4;
// let cond1= a>b;
// let cond2= a===5;
// console.log("cond1 && cond2",cond1 && cond2);
// //logical or (if one condition is true then answers true )
// console.log("cond1 && cond2",cond1 || cond2);
// //logical not(same as negoation)
// console.log(a!=b);

 //conditional statements
//  let age=3;
//  if (age>18){
//     console.log("you can vote");
//  }else{
//     console.log("you cant vote");
//  }
//  let mode="dark";
//  let color;
//  if(mode=="dark"){
//     color="black";
//  }
// if(mode=="light"){
//     color="light";
// }
// console.log(color);


//ternery operators   (works in three operands)
//  let age=25;
//  let result= age>=18 ?"adult":"not adult";
// console.log(result);

//mdn docs(online document readiing platform)

//practice queatoin4
// let num=prompt("enter a number");
// if(num%5===0){
//     console.log("it is multiple of 5");
// }else{
//     console.log("number is not multiple of 5");
// }

let grade=prompt("enter a grade");
let score;
if (grade>=90 && grade<=100){
    score="A";
}
else if(grade>=70 && grade<=89)
{
  score="B";
}
else if(grade>=60 && grade<=69)
{
      score="C";
}
else if(grade>=50 && grade<=59)
{
  score="D";
}else{
     score="E";
}
console.log("according to grade your score is",score);



