// bai1 ;
const n = 15;
console.groupCollapsed("bai1:");
const fizzBuzz = function (n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
      continue;
    }
    if (i % 3 === 0) {
      console.log("Fizz");
      continue;
    }
    if (i % 5 === 0) {
      console.log("Buzz");
      continue;
    }
    console.log(i);
  }
};
fizzBuzz(n);
console.groupEnd();

// bai2 ;
console.groupCollapsed("bai2:");
const n1 = 1234;
const sumOfDigits = function (n1) {
  let sum = 0;
  for (; n1 > 0; n1 = Math.floor(n1 / 10)) {
    sum += n1 % 10;
  }
  return sum;
};
console.log(sumOfDigits(n1));
console.groupEnd();

// bai3 ;
console.groupCollapsed("bai3:");
const n3 = 12345;
const reverseNumber = function (n3) {
  let reversed = 0;
  for (; n3 > 0; n3 = Math.floor(n3 / 10)) {
    reversed = reversed * 10 + (n3 % 10);
  }
  return reversed;
};
console.log(reverseNumber(n3));
const n3_1 = 54145;
const isPalindrome = function (n3_1) {
  return n3_1 === reverseNumber(n3_1);
};
console.log(isPalindrome(n3_1));
console.groupEnd();

// bai4.1
console.groupCollapsed("bai4:");
const findGCD = function (a, b) {
  while (b !== 0) {
    const rem = a % b;
    a = b;
    b = rem;
  }
  return a;
};
console.log(findGCD(12, 18)); // 6
// bai4.2
const findLCM = function (a, b) {
  return Math.abs(a * b) / findGCD(a, b);
};
console.log(findLCM(4, 6)); // 12
console.groupEnd();

// bai5:A
console.groupCollapsed("bai5:");
const fibonacci = function (n5) {
  let num1 = 0;
  let num2 = 1;
  let temp;
  for (let i = 0; i < n5; i++) {
    temp = num1;
    num1 = num2;
    num2 = temp + num2;
  }
  return num1;
};
console.log(fibonacci(9));

const printFibonacci = function (n6) {
  let num1 = 0;
  let num2 = 1;
  let temp;
  for (let i = 0; i < n6; i++) {
    temp = num1;
    num1 = num2;
    num2 = temp + num2;
    console.log(temp);
  }
};
printFibonacci(8); // 0 1 1 2 3 5 8 13

// bai5:B
const sumOfDivisors = function (n5_B) {
  if (n5_B <= 1) {
    return 0;
  }
  let sumLCD = 1;
  for (let i = 2; i * i <= n5_B; i++) {
    if (n5_B % i === 0) {
      sumLCD += i;
      if (n5_B / i !== i) {
        sumLCD += n5_B / i;
      }
    }
  }

  return sumLCD;
};
console.log(sumOfDivisors(12));

const isPerfectNumber = function (n5_B_1) {
  if (n5_B_1 === 0) {
    return false;
  }
  if (sumOfDivisors(n5_B_1) === n5_B_1) {
    return true;
  }
  return false;
};
console.log(isPerfectNumber(6)); // true
console.log(isPerfectNumber(12)); // false

const printPerfectNumbers = function (limit) {
  for (let i = 2; i <= limit; i++) {
    if (isPerfectNumber(i)) {
      console.log(i);
    }
  }
};
printPerfectNumbers(10000);
console.groupEnd();
