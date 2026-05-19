
function sumArray(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4])); // 10



function averageArray(numbers) {
  return sumArray(numbers) / numbers.length;
}

console.log(averageArray([1, 2, 3, 4])); // 2.5



function longestString(strings) {
  let longest = "";

  for (let str of strings) {
    if (str.length > longest.length) {
      longest = str;
    }
  }

  return longest;
}

console.log(longestString(["cat", "elephant", "dog"])); 
function stringsLongerThan(strings, num) {
  return strings.filter(str => str.length > num);
}

console.log(
  stringsLongerThan(
    ["say", "hello", "in", "the", "morning"],
    3
  )
); 
function printNumbers(n, current = 1) {
  if (current > n) {
    return;
  }

  console.log(current);
  printNumbers(n, current + 1);
}

printNumbers(5);





const people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "48", name: "Barry", occupation: "Runner", age: "25" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "7", name: "Bilbo", occupation: "None", age: "111" }
];


const sortedByAge = [...people].sort(
  (a, b) => Number(a.age) - Number(b.age)
);

console.log(sortedByAge);



const under50 = people.filter(
  person => Number(person.age) <= 50
);

console.log(under50);



const updatedPeople = people.map(person => {
  return {
    id: person.id,
    name: person.name,
    job: person.occupation,
    age: Number(person.age) + 1
  };
});

console.log(updatedPeople);



const totalAge = people.reduce((total, person) => {
  return total + Number(person.age);
}, 0);

console.log(totalAge);



const averageAge = totalAge / people.length;

console.log(averageAge);




function incrementAge(obj) {
  if (!obj.age) {
    obj.age = 0;
  }

  obj.age++;
  obj.updated_at = new Date();

  return obj;
}

const person1 = { name: "John", age: 20 };

console.log(incrementAge(person1));
console.log(person1);


// 2. Make a copy and increment the copy's age.
function incrementAgeCopy(obj) {
  const copy = {
    ...obj
  };

  if (!copy.age) {
    copy.age = 0;
  }

  copy.age++;
  copy.updated_at = new Date();

  return copy;
}

const person2 = { name: "Jane", age: 30 };

const copiedPerson = incrementAgeCopy(person2);

console.log(copiedPerson);
console.log(person2);


