//var
//redeclaration
// var a=10;
// var a=20;
// console.log(a)

//reassigning
// var a=10;
// var a=20;
// console.log(a);

// //hoisting
// console.log(b);
// var b=30;
// var b=40;
// console.log(b);

//let
//redeclaration
// let a=1;
// let a=2;
// console.log(a);

// //reassigning
// let b=1;
// let b=2;
// console.log(b);

// //hoisting
// console.log(c);
// let c=30;
// let c=40;
// console.log(c);
// const d=3;

// console.log(d);

// function multiply(a,b){
//     return b*a;
// }
// console.log(multiply(10,20));

// Arrow functions
// const mul=(c,d)=>{console.log(c*d)};
// mul(10,20);

// var mult=(e,f)=>{console.log(e*f)};
// mult(1,20);


// let arr=[1,2,3,4,5];
// console.log(arr);

// //map
// let latestArray=arr.map((value,index)=>{
//     return value*2;
// });
// console.log(latestArray);

// //filter
// let odnum=arr.filter((item)=>{
//     return item%2!=0;
// });
// console.log(odnum);

let products=[
    {
        id:1,
        name:"python",
        price:20000,
        brand:"codegnan1"
    },
    {
        id:2,
        name:"javascript",
        price:200000,
        brand:"codegnan2"
    },
    {
        id:3,
        name:"java",
        price:50000,
        brand:"codegnan3"
    },
    {
        id:4,
        name:"react",
        price:30000,
        brand:"codegnan4"
    }
]
console.log(products);
let one=document.getElementById("container");

one.innerHTML=`
${products.map((value,index)=>{
    return`
    <div>
    <h1>${value.name}</h1>
    <p>${value.price}</p>
    <p>${value.brand}</p>
    </div>
    `
}).join("")
}
`

