// // Chapter 1 Q/A

// // 1️⃣ Ek program likho jo 3 alerts sequence me show kare:

// // First: Welcome

// // Second: Rules of the website

// // Third: User se confirm karaye ki wo continue karna chahta hai.


// alert( "Welcome")

// alert(" Rules of the website \n"  +  
//     " 1:  don't break rules otherwise you will be block \n "    +
//     "  2: dont't copy of any articles \n "   +
//     "  3 : don't  copy our websites cards, images, tags " )

//     alert (" Do you want to continue singup")


//    var askQues =  prompt(" Do you agree with our rules", "yes")

//    console.log(askQues);
   




// // 2️⃣ Ek alert system banao jo:

// // Agar user 5 sec tak page par rahe to alert show ho.


// alert ("welcome to the page what do you want  for mlore querriees signup the page")

// // 3️⃣ Ek alert create karo jo user ke browser ka naam show kare.

// alert(" Welcome memona")


// // 4️⃣ Ek alert design karo jo random motivational quote show kare.

// alert("Success un logon ko milti hai jo rukte nahi, chahe raasta kitna bhi mushkil kyu na ho. 🚀")

// // 5️⃣ Ek alert system banao jo:

// alert(" wrong Password ! Try Again")


// // Chapter 2 Q/A

// // 1️⃣ Ek variable city me 5 cities store karo aur random city alert karo.

// var citiesNames = " karachi ,lahore , swat , multan , Islamabad "

// alert(citiesNames)




// // 2️⃣ Ek variable me "JavaScript" store karo aur usko reverse karke show karo.

// var word = "JavaScript" 
// var reversed =  word.split("").reverse("").join("")
// alert (reversed)

// console.log(reversed);



// // 3️⃣ Ek variable me "student" store karo aur check karo

// // Agar length 7 se zyada ho to alert "Long word".

// var   word =  "students"
// if(word.length>7)
// {
//     alert("long word")
//     console.log("long word");
    
// }

// // 4️⃣ Ek variable email me value lo aur check karo:
// // Kya usme "@" exist karta hai?


// var email = "abc@gmail.com"

// if(email.includes("@") ){
// console.log(" @ word exist");

// }

// // 5️⃣ Ek variable message me "Hello" store karo aur usko 5 times repeat karke show karo.

// var  msg = "Hello"

// for(var i = 0 ; i <= 5 ; i++){
//     alert(msg)

//     console.log(msg);
    
// }
// // Chapter 1 Q/A

// // 1️⃣ Ek variable age me number lo aur check karo:

// // Agar age 18 se kam hai to alert "Minor".



// var age = +prompt("Enter your age")

// if(age <18){
//     alert(" you are less age")
// }


// // 2️⃣ Ek variable num lo aur check karo:

// // Wo even hai ya odd.

// var num = prompt(" enter a number to check number is odd or even")


// if (num % 2 !== 0) {
 
//     alert ("this is even number")
// }else{
//     alert ("this is odd number")
// }

// // 3️⃣ 3 variables lo aur largest number find karo.


// var num1 = 3
// var num2 = 5
// var num3 = 7

// var largestNum =Math.max( num1, num2 , num3)

// console.log(" The largest Num is " + largestNum)





// // 4️⃣ Ek number lo aur uska factorial calculate karo.





// var num = 5; // factorial of 5
// var factorial = 1;

// for (var i = 1; i <= num; i++) {
//     factorial *= i;  // factorial = factorial * i
// }

// console.log("Factorial of " + num + " is: " + factorial);

// // // 5️⃣ Ek number lo aur check karo prime hai ya nahi.



// var num = prompt("Enter a number to check number if prime or not ")

// if( num %2 === 0||  num % 3 === 0){
//     console.log("prime number nahe ha");
    

// }
// else{
//         console.log("prime number ha");

// }
