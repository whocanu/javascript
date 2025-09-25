//loops and strings
//for loop
// for (let a=1;a<=6;a++){
//     console.log("sonu");
// }
// for (let a=4;a<=6;a++){
//     console.log("hello world",a);
// }
// //calculate sum of n numbers
// let sum=0;
// let n=100;
//  for(let i=1;i<=n;i++){
//  sum=sum+i;
//  }
//  console.log("sum is",sum);
 
 
 // while loops
//  let i=1;
//  while(i<=6){
//     console.log("hello");
//     i++;
//  }
 //do while
//  let i=6
// do{
//     console.log("marco",i);
//     i++;
// }while(i<=9);


//for-of loop key value return garxa
// let student={
// name:"sonu",
// age: 20,
// gender:"male",   
// }
// for(let a in  student){
//     console.log("key",a,"value",student[a]);
// }

//print all the number from 0 to 100
// for(let i=0;i<=100;i++){
//     if(i%2==0){
// console.log("it is even number",i);
//     }
// }

//create a game where you have to start with any random game number.Ask user to keep guesssing the game nmber until the user enters the correctvalue.
// let gamenumber=20;
//  let num=prompt("enter the game number");
// if(num==gamenumber){
//     console.log("you have entered correct number");
// }else{
//     console.log("re enter the number");
// }

// while(num !==gamenumber){
//       prompt("reenter the number");
// }
// console.log("congrstulations!");

 //strings in js
// let str="apna college";
// console.log(str[0]);//calculates value of string

// //tempelate literals
// let sentence= `this is a templeate literal`;
// console.log(typeof sentence);

// let obj={
//       item:"pen",
//       price:10,
// };
// let output=`the cost of ${obj.item} is ${obj.price} rupees`;
// console.log(output);
// let ab=`the addition is ${1+2+3} `;
// console.log(ab);

// //escape characters
// let str="sonu\tyadav";
// console.log(str.length);

//string methidss in js
// let str1="  apna  college   ";
// let str2="kathmandu";
// console.log(str1.concat(str2)); 

//question. prompt the user to enter their full username.generate a username for them based on the input. start a username with @,followed by their full name and ending with the full length.
let name=prompt("enter your full name");
let str=(name.length);
let a="@";
console.log(a+name+str);

