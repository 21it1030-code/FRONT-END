// function addNum(a,b){
//     console.log(a+b);
// }
// addNum(10,20);
// //addNum(11,100);
// function wish(){
//     console.log("Good Morning welcome to JavaScript");
// }
// document.getElementById("one").innerHTML = "Welcome to JavaScript using Header h1 tag";
// document.getElementById("two").innerHTML = "Welcome to JavaScript using paragraph p tag";

//EventListener(event, function)
//onsubmit
document.getElementById("myform").addEventListener
("submit", function(e){
    e.preventDefault();
    // console.log("Form Submitted");
    // console.log("Form connected");
    //alert("Form Submitted");

    //form validation
    var name = document.forms["myform"]["username"].value;
    //alert(name);
    var usernameRegex = /^[0-9]{10}$/;
    if(!usernameRegex.test(name)){
        alert("Invalid username");
        return false;
    }
    alert("Form Submitted Successfully");
    return true;

})