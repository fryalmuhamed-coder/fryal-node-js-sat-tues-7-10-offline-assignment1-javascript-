// 1.
let x =123 
let resule = Number(x) + 7
console.log(resule) 

// 2.
 const checkFalsy =(val) => {
     if(!val){
        return "invalid";
     }
     return val;
 }
 console.log(checkFalsy(0));


// 3.
 for (let i =1 ;
     i<=10;
     i++)
     {
        if(i%2==0){
            continue;
        }
         console.log(i);
     }



    //  4.
    let number =[1,2,3,4,5];
    let evens = number.filter((num) => num % 2 === 0);
    console.log(evens);



    // 5.
const mergeArrays = (arr1, arr2) => [...arr1, ...arr2];
console.log(mergeArrays([1, 2, 3], [4, 5, 6]));



// 6. 
const getDay = (num) => {
    switch(num){
        case 1:
            return "sunday";
        case 2:
            return "monday";
        case 3:
            return "tuesday";
        case 4:
            return "wednesday";
        case 5:
            return "thursday";
        case 6:
            return "friday";
        case 7:
            return "saturday";
        default:
            return "invalid";
    }
    consol.log(getDay(2));

}



// 7.
 const getLenths = (arr) =>  arr.map((item) => item.length);
 console.log(getLenths(["a","ab","abc"]));


// 8.
const checkDiv =(n) => (n %3 ===0 && n %5 ===0) ? "Divisible by both ": "Not divisible by both";
console.log(checkDiv(15));




// 9. 
const square =(n) => n*n;
console.log(square(5));




// 10.
 const formatUser =({name, age }) => `${name} is ${age} years old`;
 console.log(formatUser({name:"John", age: 25}));





// 11.

const sumAll =(...nums) => nums.reduce((a,b) => a + b , 0);
console.log(sumAll(1,2,3,4,5));



// re
// 12.
const waitSuccess = () =>{
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
};
waitSuccess().then((message) => console.log(message));



// 13.
const findMax = (arr) => Math.max(...arr);
console.log(findMax([1, 3, 7, 2, 4])); 


// 14.

const getKeys = (obj) => Object.keys(obj);
console.log(getKeys({ name: "John", age: 30 })); 


// 15.

const splitWords = (str) => str.split(" ");
console.log(splitWords("The quick brown fox"));  













// B .part2
// 1.  forEach  بتشتغل علي  ال (array) 
//بس وبتاخد كل  عنصر  وتنفذ  عليه  الامر  لاكن  مقدرش اوقفها في النص  لا  (break  , continue   بيشتغلو جواها )
// [1.2.3].forEach (num => consol.log(num))
//  for of   بتشتغل  علي اي حاجه  قابله للف عليها   (array,string ) اقدر اوقفها  واتخطي اي  عنصر
// for (const num of [1.2.3]){ if(num == 2) break;  consol.log(num);}


// 2. hosting    الجافاسكريبت  قبل ما  تشغل الكود بترفع اسماء  المتغيرات  والدوال لفوق كله  بطريقه  غير  مرئيه 
//  لو استخدمت var قبل ما  تعرفيها بيدي  undefined  مش  error   لان الاسم  اترفع بس القيمه  لسه متعملهاش  تعريف
//  اما ال function  العاديه  فبيترفع  الاسم والمحتوي كله  مع بعض فتقدري تناديها حتي لو كتبتها ف الكود 

// tzd (temporal dead zone)   هي المنطقه الممنوعه  لل let ,const  لو حاولت  استخدمها قبل السطر بتاعهم   بيظهر  error  مباشره 
// refrenceerror  بدل ما ترجع undefined   زي ال var 




// 3.==  بتقارن  القيم  وبتحول الانواع  لبعض الاول    يعني  مثلا    
// (نص لرقم )  وده  احيانا   بيطلع  نتايج  غريبه  ومش  متوقعه  
//  ===  اوضح  وادق  بتقارن  القيمه  والنوع   مع  بعض  من  غير اي  تحويل   فالنتيجه دايمت  متوقعه  

// true
5== "5"
// false   
5==="5"

// true
 null== undefined;
// false
// null=== undefined;




// 4. try   بيتحط  فيها  الكود ال  ممكن    يقع 
// catch    بتشتغل بس لو حثل الخطأ فعلا  عشان  يتمسك  بهدوء بدل ما البرنامج  كله  يقف  



// 5.  conversion       تحويب  صريح    انا ال بطلب التحويل بوضوح  زي  ما  بكتب      number("5")   string(5)
//  coercion     تحويل  ضمني    الجافا  اسمريبت  هي ال  بتحول النوع  لوخدها   من  غير  ما اطلب   
//  3+"5"



