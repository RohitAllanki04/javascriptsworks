let a = 23//a is indentifer 
console.log(a)
console.log(typeof a)
let b = -1/0
console.log(b)
console.log(typeof b)
let c='hello'/2
console.log(c)
console.log(typeof c)
let d=9007199254740992897
console.log(d)//let d=105.2n is error bigint real number only for whole number
console.log(typeof d)
let e=9007199254740992897n// mention bigint like this
console.log(e)
console.log(typeof e)
let f="ROhit"
console.log(f)
console.log(typeof f)
let hasPassport=false;
console.log(hasPassport);
console.log(typeof hasPassport)
let g
console.log(g)
console.log(typeof g)
let h=String(a)//number into String(type casting)
console.log(h)
console.log(typeof h)
let i=String(hasPassport)//boolean into String
console.log(i)
console.log(typeof i)
let j="$"//123Tap
let j1="123Tap"
let k=Number(j)
let k1=parseInt(j1)
console.log(j)
console.log(k)
console.log(typeof j)
console.log(typeof k)
console.log(j1)
console.log(typeof j1)
console.log(k1)
console.log(typeof k1)
console.log(Boolean(a))
console.log(typeof Boolean(a))
console.log(Number(hasPassport))
console.log(typeof Number(hasPassport))
let age=18//age=20 
console.log(age == 18)// false
let userName="Rohit04"
let entered_userName="Rohit04"
console.log(userName===entered_userName)
console.log(hasPassport == false)
console.log(5==Number('5'))//explicit type casting
console.log(5=='5')//implict type casting(type coercion)
console.log(5==='5')
console.log(true == 1)
console.log(null==undefined)
console.log(null===undefined)
/*console.log(''==0)
console.log(''===0)*/
console.log(NaN== NaN)
console.log(NaN ===NaN)
/*
console.log(false == null)
console.log('001'==1)
console.log('010'==10)
console.log(0==null)
console.log(0==undefined)
*/
let Age=20;
if(Age>=18) console.log("WELCOME TO CULB!")

let isVIP=true;

if(isVIP ==true)
{
    console.log("WELCOME TO THE VIP LOUNGE")
}
else{
    console.log("WELCOME TO THE REGULAR LOUNGE")
}

//ternary operator
age>=18 ? console.log("you can vote"):console.log("you don't have authority to vote")
let username="admin"
switch(username)
{
    case "admin":
        console.log("FULL ACCESS GRANTED")
    break;
    case "editor":
        console.log("editor access granted")
        break;
    case "student":
         console.log("student access granted")
         break;
    default:
        console.log("acsess denied")

}
for(let i=1;i<5;i++) console.log("*")//same while,do while

/*
 for(let i=0;i<5;i++) row=row+"*";//concatentation
 for(let i=0;i<5;i++) console.log(row);
 */

 for(let i=0;i<5;i++)
 {
    let row;
    row="";
    for(let j=0;j<5;j++) row=row+"*";
    console.log(row);
 }
let z=5;
 for(let row=1;row<=z;row++)
 {
    let roww;
        roww="";
    for(let col=1;col<=z;col++)
    {
        if(row==1 || row==z || col==1 || col==z)
            roww+="*";
        else
           roww+=" ";
    }
    console.log(roww);
 }


 let z1=20;
 for(let row=1;row<=z1;row++)
 {
    let roww;
        roww="";
    for(let col=1;col<=z1;col++)
    {
        if(row==1 || row==z1 || col==1 || col==z1 || row==col || row==Math.floor(z1/2) || col==Math.floor(z1/2) || col+row==z1 || col+row==(z1/2) || col-row==Math.floor(z1/2) || row-col==Math.floor(z1/2) || row+col==z1+Math.floor(z1/2))
            roww+="*";
        else
           roww+=" ";
    }
    console.log(roww);
 }
 let a1=100;
 let b1=200;
 function add()
 {
    let c;
    c=a1+b1;
    console.log(c);
 }
add();

function sub()
{
    let c;
    c=a1-b1;
    return c;
}

let res=sub();
console.log(sub());
console.log(res);

function mul(a1,b1)
{
    let c;
    c=a1*b1;
    console.log(c)
}
mul(a1,b1);

function div(a1,b1)// function declaration
{
    let c;
    c=b1/a1;
    return c;
}
console.log(div(a1,b1));

let addd=function(a,b)// function experssion
{
    return a+b;
} 
console.log(addd(10,20))

let adddd=(a,b) =>//arrow function
{
    return a+b;
}

let addddd=(a,b) => a+b;// arrow function

console.log(addddd(50,60));

//immediately invoked function expression(IIFE)

(function()
{
    console.log("I RUN IMMEDIATELY")
})();

console.log(aq);
var aq=100; //Hoisting--(change the sttructure of code )(finds declaration) making declarations at top of gobal scope.
console.log("===",aq)

//it amking into
/*
var a;
console.log(a);
a=100;
console.log(a);
*/ 
//because of hoisting

greet()
function greet(){
console.log("hello")
}

let r;
r={
    name:'BMW',
    cost:75.6,
    mileage:8.6,

    start:function()
    {
console.log("car is starting...");
    },
    stop:function()
    {
        console.log("car is stopping...");
    },
    accelerate:function()
    {
console.log("car is accerating...");
    }
};
console.log(r.name);
r.start();

//{};  -->object
let r1=r;//stored in variable
r1.name="KIA";
console.log(r.name)
//passed to function
function carr(car)
{
    console.log(car);
}
 let c1={
    name: "RollRoyce",
    price: 2.3,
    milage: 7,
 };
carr(c1);
 console.log(c1);
// retured from function
 function exmp()
 {
    let c1={
        name:"BMW",
        cost: 75.6,
        mileage:6,
        juspay: function()
        {
            console.log('juspay=56');
        }
    };
    return c1;
 }

 console.log(exmp())

 //object are frist class citizen , and function also object,that first class citizens.


 function exmpp(fun)// call back function(passing as function to input) //higher order function(collecting function as input)
 {
fun(100,200)
 }

 function add(a,b)
 {
    console.log(a+b);
 }

 exmpp(add)

 //scope chain

 let userNamee="sarah";
 let userRole="Admin";
 function checkAccess()
 {
    let hasAccess=false;
    if(userRole==="Admin")
    {
        let welcomeMsg = '${userNamee} you have admin privileges!';
        hasAccess=true;
        console.log(welcomeMsg);
    }
    console.log("Has Access:",hasAccess)
 }

 checkAccess();

 //closure

 function outerfunctionn()
 {
    console.log("outerfunction excution started");
    let outervar=10;
    function innerFunctionn()
    {
        console.log("outerVar:",outervar)
    }
    console.log("outerfunction excution finished");
    return innerFunctionn;
 }

exmppppp=outerfunctionn();
 exmppppp();// first excuting is outterfunction but after that inner function acces varaibles outer function block scope.//lexical scope. 


 function createCounter()
 {
    let count=0;
    return function()
    {
        count+=1;
        console.log(count);
    }
 }

 let counterA=createCounter();
 counterA();
 counterA();

 let counterB=createCounter();
 counterB();
 counterB();