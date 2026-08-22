//1
function isLeapYear(year){
 year = 2024;
if (year % 400 === 0) {
   return true;
} else if (year % 100 === 0) {
   return false;
} else if (year % 4 === 0) {
   return true;
} else {
   return false;
}
};

//2
function generateFibonacci(n){  
let result = [0,1];   
 for(let i=2; i<n; i++){ 
    result.push(result[result.length - 1]+result[result.length - 2])  
  } 
  return result;
};

//3
function findGCD(a, b){
   
   while(b !==0){
let reminder = a % b;
 a = b;                  
b = reminder;           
   }
   return a;
};

//4
function findLCM(a, b){
  let gcd = findGCD(a,b)
let lcm = (a*b) / gcd;
return lcm  
};

//5
function isPrime(num){
  for(let i = 2; i < num; i++){
if(num % i === 0 ){
return false
}
  }
  return(true);
}
