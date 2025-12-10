// ЗАДАНИЕ 1
const student = { name: "Ivan", age: 21, skills: ["js", "css"] };

const { name, age } = student;
console.log(name); // 1
console.log(age);  

const [skill1, skill2] = student.skills;
console.log(skill1); // 2
console.log(skill2); 

function printStudent({ name, age }) {
    console.log(`student ${name}, age ${age}`); // 
}
printStudent(student);



// ЗАДАНИЕ 2
function sumAndMultiply(first, ...numbers) {
  let m = 0;
  for (let num of numbers) {
    m = m + num;
  }
  return first * m;
}

console.log(sumAndMultiply(2, 3, 4)); //рандомные числа 
console.log(sumAndMultiply(5, 1, 2, 3)); 


// ЗАДАНИЕ 3
const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]

const arr = [
    ...arraySecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird
];
console.log(arr);  
