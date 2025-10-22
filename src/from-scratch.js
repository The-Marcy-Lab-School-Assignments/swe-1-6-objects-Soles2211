const coolGreeting = (person) => {
  if (person.isCool === true) {
    return `What is UP ${(person.name).toUpperCase()}? How you been doin'?`;
  } else {
    return`Greetings ${person.name}, how have you been lately?`;
  }
};

const haveBirthday = (person) => {
  person.age += 1;
  console.log(person)
};

const becomeSecretAgent = (person, spyHandle) => {
  delete person.name;
  person.spyHandle = spyHandle;
  console.log(person);
};

const carMaker = (name, maker, year) => {
  const car = {
    name: name,
    maker: maker,
    year: year, 
    needsOilChange: false
  }
  return car;
};

const weAreNotFriends = (person) => {
  return person.friends.pop();
};

const listHobbies = (person) => {
  for (let hobby in person.hobbies) {
    console.log(`${person.name} likes ${person.hobbies[hobby]}.`);
  }
};

const getNextOpponent = (team) => {
  if (team.matches < 1) {
    return null;
  } else {
    return team.matches[0].teamName;
  }
};

const listAllKeys = (obj) => {
  return Object.keys(obj);
};

const listAllValues = (obj) => {
  return Object.values(obj);
};

const convertToMatrix = (arr) => {
  let newArr = [];
  if (arr.length > 0) {
  newArr.push(Object.keys(arr[0]));
  }
  for (let key in arr) {
    newArr.push(Object.values(arr[key]));
  }
  return newArr;
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};

// console.log(coolGreeting({
//   name: 'Sara',
//   bio: 'Too cool 4 skool.',
//   age: 32,
//   isCool: true
// }));

// haveBirthday({
//   name: 'Sara',
//   bio: 'Too cool 4 skool.',
//   age: 32,
//   isCool: true
// });

// becomeSecretAgent({
//   name: 'Sara',
//   bio: 'Too cool 4 skool.',
//   age: 32,
//   isCool: true
// }, "Sara");

//console.log(carMaker("Toyota", "Bandai Namco", 2001));

// console.log(weAreNotFriends({
//   name: 'Sara',
//   bio: 'Too cool 4 skool.',
//   age: 32,
//   isCool: true,
//   friends: ["Jake", "Kaya", "Blake"]
// }));

// listHobbies({
//   name: 'Jo',
//   age: 34,
//   hobbies: ['running', 'biking', 'baking'],
// });

// console.log(getNextOpponent({
//   name: 'Fighters',
//   sport: 'basketball',
//   wins: 3,
//   location: {
//     city: 'Bridgeport',
//     state: 'CT',
//   },
//   matches: [
//     {
//       teamName: 'Dunkaroos',
//       skill: 9,
//       wins: 12,
//     },
//     {
//       teamName: 'Space Jammers',
//       skill: 10,
//       wins: 16,
//     },
//     {
//       teamName: 'Mustangs',
//       skill: 6,
//       wins: 10,
//     },
//   ]
// }));

// console.log(listAllKeys({
//   name: 'Jo',
//   age: 34,
//   hobbies: ['running', 'biking', 'baking'],
// }));

// console.log(listAllValues({
//   name: 'Jo',
//   age: 34,
//   hobbies: ['running', 'biking', 'baking'],
// }));

console.log(convertToMatrix([
  {
    name: 'Sara',
    age: 30,
    bio: 'What a legend',
  },
  {
    name: 'Bob',
    age: 30,
    bio: "Kind of mean if we're being honest",
  },
]));
