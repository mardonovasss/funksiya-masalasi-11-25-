// // function 11 - masala

// function isPrime(N) {
//     if (N <= 1) return false;
//     for (let i = 2; i < N; i++) {
//         if (N % i === 0) {
//             return false;}
//     }return true;
// }
//    console.log(isPrime(7)); 


// function 12 - masala 

//   function isPrime(N) {
//     if (N <= 1) return false;

//     for (let i = 2; i < N; i++) {
//         if (N % i === 0) return false;
//     }

//     return true;}

//     function numberOfPrime(N) {
//        let count = 0;

//     for (let i = 2; i <= N; i++) {
//         if (isPrime(i)) {
//             count++;}
//         } return count;
// }
//    console.log(numberOfPrime(10)); 


// function 13 - masala 

//    function digitCount(K) {
//     let count = 0;

//     while (K > 0) {
//         count++;
//         K = Math.floor(K / 10);}
//          return count;
// }
//   function digitNth(K, N) {
//     if (digitCount(K) < N) return -1;

//     for (let i = 1; i < N; i++) {
//         K = Math.floor(K / 10);
//     }return K % 10;
// }
//    console.log(digitNth(105782, 5)); 
//     console.log(digitNth(1057, 5));   


// function 14 - masala 

    // function inverseNumber(N) {
//     let result = 0;

//     while (N > 0) {
//         let digit = N % 10;
//         result = result * 10 + digit;
//         N = Math.floor(N / 10);
//     }

//     return result;
// }
//      console.log(inverseNumber(56814)); 


// function 15 - masala 

//    function inverseNumber(N) {
//     let result = 0;
    
//     while (N > 0) {
//         result = result * 10 + N % 10;
//         N = Math.floor(N / 10);
//     }return result;
// }
//    function isPalindrom(N) {
//      return N === inverseNumber(N);
// }
//      console.log(isPalindrom(1678761)); 
//        console.log(isPalindrom(12345));   


// function 16 - masala 

//    function factorial(N) {
//     if (N < 0) return 1;

//     let result = 1;

//     for (let i = 1; i <= N; i++) {
//         result *= i;}
//        return result;
// }
//    console.log(factorial(5)); 


// function 17 - masala 

//    function getSum3(N) {
//     let sum = 0;

//     for (let i = 1; i <= N; i++) {
//         if (i % 3 === 0) {
//             sum += i;}
//     } return sum;
// }
//      console.log(getSum3(15)); 


// function 18 - masala 

//    function sumOddEven(N) {
//       let even = 0;
//        let odd = 0;
//     for (let i = 1; i <= N; i++) {
//         if (i % 2 === 0) {
//             even += i;
//         } else {
//             odd += i;}
//     } return even + ", " + odd;
// }
//    console.log(sumOddEven(10)); 


// function 19 - masala 

//   function invertTime(H, M, S) {
//     return H * 3600 + M * 60 + S;
// }
//    console.log(invertTime(0, 6, 40));


// function 20 - masala 

//    function decTime(H, M, S) {
//     let total = H * 3600 + M * 60 + S;
//     total--;
//     let h = Math.floor(total / 3600);
//     let m = Math.floor((total % 3600) / 60);
//     let s = total % 60;
//    return (
//         String(h).padStart(2, "0") + ":" +
//         String(m).padStart(2, "0") + ":" +
//         String(s).padStart(2, "0") );
// }
//     console.log(decTime(0, 6, 40)); 

// function 21 - masala 

//    function isLeapYear(Y) {
//     if (Y % 400 === 0) return true;
//     if (Y % 100 === 0) return false;
//     if (Y % 4 === 0) return true;

//     return false;
// } console.log(isLeapYear(2024)); 
// console.log(isLeapYear(2023)); 


// function 22 - masala 

//    function isLeapYear(Y) {
//     return Y % 400 === 0 || (Y % 4 === 0 && Y % 100 !== 0);}

//    function monthDays(M, Y) {
//     if (M === 2) {
//         return isLeapYear(Y) ? 29 : 28;}

//     if (M === 4 || M === 6 || M === 9 || M === 11) {
//         return 30; }

//     if (M >= 1 && M <= 12) {
//         return 31;}
//     return 0;

// } console.log(monthDays(2, 2020)); 
//     console.log(monthDays(3, 2021)); 


// function 23 - masala 

//    function isLeapYear(Y) {
//     return Y % 400 === 0 || (Y % 4 === 0 && Y % 100 !== 0);
// }
// function monthDays(M, Y) {
//     if (M === 2) return isLeapYear(Y) ? 29 : 28;
//     if ([4, 6, 9, 11].includes(M)) return 30;
//     if (M >= 1 && M <= 12) return 31;
//     return 0;
// }
// function prevDate(D, M, Y) {
//     D--;

//     if (D === 0) {
//         M--;

//         if (M === 0) {
//             M = 12;
//             Y--;}
//       D = monthDays(M, Y);}
//      return (
//         String(D).padStart(2, "0") + "." +
//         String(M).padStart(2, "0") + "." + Y );
// }  console.log(prevDate(10, 3, 2022)); 


// function 24 - masala 

//    function isLeapYear(Y) {
//     return Y % 400 === 0 || (Y % 4 === 0 && Y % 100 !== 0);
// }

// function monthDays(M, Y) {
//     if (M === 2) return isLeapYear(Y) ? 29 : 28;
//     if ([4, 6, 9, 11].includes(M)) return 30;
//     if (M >= 1 && M <= 12) return 31;
//     return 0;
// }

// function nextDate(D, M, Y) {
//     D++;

//     if (D > monthDays(M, Y)) {
//         D = 1;
//         M++;

//         if (M > 12) {
//             M = 1;
//             Y++;}
//     } return (
//         String(D).padStart(2, "0") + "." +
//         String(M).padStart(2, "0") + "." + Y);
// } console.log(nextDate(10, 3, 2022)); 


// function 25 - masala 

//    function isLeapYear(Y) {
//     return Y % 400 === 0 || (Y % 4 === 0 && Y % 100 !== 0);
// }

//    function monthDays(M, Y) {
//      if (M === 2) return isLeapYear(Y) ? 29 : 28;
//       if ([4, 6, 9, 11].includes(M)) return 30;
//        if (M >= 1 && M <= 12) return 31;
//     return 0;
// } function nextDate(D, M, Y) {
//     D++;
//     if (D > monthDays(M, Y)) {
//         D = 1;
//         M++;

//         if (M > 12) {
//             M = 1;
//             Y++; }
//     } return (
//         String(D).padStart(2, "0") + "." +
//         String(M).padStart(2, "0") + "." + Y);
// } console.log(nextDate(10, 3, 2022)); 
