let scores= [45,78,89,56,90,67]

let findhighscore= Math.max(...scores);
console.log("highest score is==>",findhighscore);

let findlowscore= Math.min(...scores);
console.log("lowest score is==>",findlowscore);

let numofstudents= scores.length;
console.log("number of students==>",numofstudents);



//2 shopping cart
let cart =[2500,1200,3000,1500 ,4500,3500];


console.log(cart)

let addnewitem = cart.push(7500);
console.log( "new item added",addnewitem);

let removelastitem = cart.pop();
console.log("remove last item", removelastitem);



let removefirstitem = cart.pop();
console.log("remove first item", removefirstitem);
let unshiftfirstitem = cart.shift(cart);
console.log("remove first item", unshiftfirstitem);
console.log("remove first item", cart);

cart[0]=3200
console.log("first cart changed==>",cart)


// 3 class attendance
let student = ["aisha", "john","michael","fatima"];
console.log    (  "students name==>",student);

let addnewstudent =student.push("david");
console.log("new student added==>",addnewstudent);

console.log("students name==>", student);


let removestudent =student.splice(1,1);
console.log("john was removed",removestudent);
console.log("students name==>", student);

let checkifexist= student.includes("fatima");
console.log("confirm if fatima is in class==>",checkifexist);


//  4 product discount
let price=[500,1200,300,1500];
let sortprice=price.sort();
console.log("sorted price==>",sortprice);

let reverseprice=price.reverse();
console.log("reversed price==>",reverseprice);

let get2cheapest=price.slice(0,2);
console.log("2 cheapest price==>",get2cheapest);



// 5 bank Transactions
let Transactions=[2000,-500,3000,-1000,500];
let removelasttransaction= Transactions.pop();
console.log("remove last transaction==>",removelasttransaction);

let addnewtransaction= Transactions.push(1500);
console.log("new transaction added==>",addnewtransaction);

checkifexist= Transactions.includes(-500);
console.log("check if -500 exist==>",checkifexist);



// 6 library Transactions
let books=["harr potter","the alchemist","atomic habits","rich dad poor dad"];
console.log("books in library==>",books);

let checkifbookexist= books.includes("the alchemist");
console.log("check if the alchemist exist==>",checkifbookexist);
let addnewbook= books.push("think and grow rich");
console.log("new book added==>",addnewbook);

let removebook= books.splice(0,1);
console.log("book removed==>",removebook);
console.log("books in library==>",books);

// 7 exams result
let results=["pass","fail","pass","pass","fail","pass"];
let reverseresults= results.reverse();
console.log("reversed results==>",reverseresults);

let joinresults= results.join(",");
console.log("joined results==>",joinresults);

let splitresults= joinresults.split(",");
console.log("split results==>",splitresults);