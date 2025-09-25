// // let array=[1,2,3,4,5];
// // console.log(array);
// // console.log(array.length);
// // let heroes=["ironman","spiderman","batman","hulk"];
// // for(let ind=0;ind<heroes.length;ind++){
// // console.log(heroes[ind]);
// // }

// // //for-of loop
// // let city=["ktm","lalitour","bkt","sanga","kavre"];
// // for(let cit of city){
// //     console.log(cit.toUpperCase());
// // }

// //q for a given array with marks of student[85,97,44,76,60].find the average marks
// // let marks=[85,97,44,37,76,60]
// // let sum=0;
// // for(let val of marks){
// //    sum=sum+val;
// // }
// //    let average=sum/marks.length;
// //    console.log("average marks is",average);


// // let price=[250,645,300,900,50];
// // for(let i=0;i<price.length;i++){
// //     let offer=price[i]/10;
// //     price[i] -=offer;
// // }
// //  console.log(price);

// // let foodItems=["potato","apple","litchi","tomato"];
// // // console.log(foodItems);
// // // let deletedItem=foodItems.pop();
// // // console.log(foodItems);
// // // console.log(deletedItem);
// // console.log(foodItems);
// // console.log(foodItems.toString());//single array ma display garauxa data lai


// let marvelHeroes=["thor","spiderman","ironman","antman","drstrange"];
// // let dcHeroes=["superman","batman"];
// // let heroes=marvelHeroes.concat(dcHeroes);
// // console.log(heroes);
// // console.log(marvelHeroes);
// // console.log(marvelHeroes.slice(1,4));//specific value only shown
// let array=[1,2,3,4,5,6,7];
// array.splice(3,0,1,10,20);

//create an array to store companies bloomberg,microsoft,uber,google,ibm,netflix
//a.remove the first company from array
//b.remove uber add ola in its place 
//c.add amazon at the end
let arr=["bloomberg","microsoft","uber","ibm","netflix"];
//arr.shift();
arr.splice(2,1,"ola");
//arr.push("amazon");

