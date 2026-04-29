showSection('Part 1: Arrays');

// STEP #1
const parkNames = [
  'Yellowstone National Park',
  'Sequita National Park',
  'Zion National Park',
  'Grand Canyon National Park',
  'Yoesmite National Park',
  'Glacier National Park',
  'Olympic National Park',
];
show('Task 1: Park Array', parkNames);

// STEP #2
const firstPark = parkNames[0];
show('Task 2: firstPark index [0]', firstPark);

const lastIndex = parkNames.length - 1;
const lastPark = parkNames[lastIndex];
show('Task 2: lastPark (length -1)', lastPark);

const middleIndex = parkNames[4];
show('Task 3: middle index [4]', middleIndex);

// Step #3
showSection('Task 3: Standard for loop (check console');
for (let i = 0; i <= parkNames.length; i++) {
  const currentPark = parkNames[i];
  console.log('Park #' + i + ':' + currentPark);
}

// STEP #4
showSection('Task 4: for...of Loop (check console)');

for (const park of parkNames) {
  console.log(park);
}

// STEP #5
showSection('Task 5: forEach (Chceck console)');
parkNames.forEach(function (parkName) {
  console.log(parkName);
});

// STEP #6
const officalNames = parkNames.map(function (endingOfParkNames) {
  return endingOfParkNames + ' ' + 'United-States';
});
show('Task 6: New Array', officalNames);

//STEP #7
const longNames = parkNames.filter(function (charactersWithTwenty) {
  return charactersWithTwenty.length > 20;
});
show('Task 7: Filtered Array With Charachters greater than 20', longNames);

//STEP #8
const firstGPark = parkNames.find(function (parkWithG) {
  return parkWithG[0] === 'G';
});
show('Task 8: Found First National Park with the letter G', firstGPark);

// PART 2 : OBJECTS

show('Part 2/ task 9: Objects');

// STEP #9
const myPark = {};
myPark.name = 'Yosemite National Park';
myPark.state = 'California';
myPark.established = 1890;
myPark.entranceFee = '$35';
myPark.wildneressproperties = 'Lodging';
show('Task 9: My Parks Facts(empty object with special properties)', myPark);

//STEP 10
const otherPark = {
  name: 'Joshua Tree',
  state: 'Califonia',
  established: 1936,
  entranceFee: '$30',

  'managed by': 'National Park',
  location: {
    region: 'Southern Califonia',
    latitude: '34.1347° N, 116.3131° W',
  },
};
show('Task 10: Show other Park', otherPark);

// STEP 11
show('Task 11: otherPark.name (using dot notation)', otherPark.name);
show(
  'Tak 11: otherPark.established (using dot notation)',
  otherPark.established,
);

//Step 12
show('Task 12: Bracket-Notation', otherPark['state']);
show('Task 12: Bracket-Notation', otherPark['entranceFee']);

const propertyToAccess = 'name';
show(
  'Tsk 12: Using that variable inside bracket notation to acess the property',
  otherPark[propertyToAccess],
);

//STEP 13
show('Managed by', otherPark['managed by']);

//STEP 14 Delete Property
show('Entarnce Fee: ', otherPark.entranceFee);
delete otherPark.entranceFee;
show('(Undefined)', otherPark.entranceFee);
show('Full Park', otherPark);

//Step15
const regionVariable = otherPark.location;
show('Task 15: longhand way', regionVariable);

const regionValue = regionVariable.region;
show('Task 15: longhand way', regionValue);

show('Task 15: Shorthand way', otherPark.location.region);

//Step16
myPark.getDescription = function () {
  return 'Yosemite was established in 1890 in Califonia';
};
show('Result', myPark.getDescription());

//Step17
const featuredPark = {
  name: 'Redwood',
  state: 'California',
  established: 1968,
  annualVistors: '1.2 million',
  getLabel: function () {
    return this.name + ' National Park(' + this.state + ')';
  },
  getAge: function () {
    const currentYear = 2026 - this.established;
    return 'Its been ' + currentYear + ' years since its been established';
  },
};
show('Task 17: Using this keyword', featuredPark.getLabel());
show(
  'Task 17: Years since it was open using this keyword',
  featuredPark.getAge(),
);

//Step18
show('Part 3: Arrays of Objects');

const parks = [
  {
    name: 'Yellowstone',
    state: 'Wyoming',
    established: 1872,
    areaSqMiles: 3468,
    annualVistors: 4900000,
    entranceFee: 35,
  },
  {
    name: 'Yosemite',
    state: 'California',
    established: 1890,
    areaSqMiles: 1169,
    annualVistors: 3300000,
    entranceFee: 35,
  },
  {
    name: 'Grand Canyon',
    state: 'Arizona',
    established: 1919,
    areaSqMiles: 1904,
    annualVistors: 4700000,
    entranceFee: 35,
  },
  {
    name: 'Zion',
    state: 'Utah',
    established: 1919,
    areaSqMiles: 229,
    annualVistors: 4700000,
    entranceFee: 0,
  },
  {
    name: 'Rocky Mountain',
    state: 'Colorado',
    established: 1915,
    areaSqMiles: 415,
    annualVistors: 4400000,
    entranceFee: 35,
  },
];
showTable('Task 18: Parks Inventory, Check console', parks);

//STEP19 Loop through the array of objects
parks.forEach(function (item) {
  console.log(item.name + '(' + item.state + ') -Est.  ' + item.established);
});

//STEP20 Filter the parks array
const freeParks = parks.filter(function (free) {
  return free.entranceFee === 0;
});
showTable('Task 20: filtered through array for free parks = 0', freeParks);

const busyParks = parks.filter(function (busy) {
  return busy.annualVistors > 4000000;
});
showTable(
  'Task 20: filtered parks array to get visitors with more than 4 Million',
  busyParks,
);

//STEP21 Map the Parks Array to Labels
const labels = parks.map(function (label) {
  return label.name + '-' + label.state + '(' + label.established + ')';
});
show('Task 21: Mapping out the array with labels', labels);

//PART 4

//Task 22 - Object Manipulation
showSection('Part 4: Object Manupulation');

const basePark = {
  name: 'Crater Lake',
  totalAcres: 183224,
  state: 'Oregon',
  annualVistors: 500000,
  entranceFee: 25,
};

const updatedPark = Object.assign({}, basePark);
updatedPark.entranceFee = 30;
show('Original Entrance-Fee', basePark);
show('Show updated entrance fee', updatedPark);

//Task 23 - Reference vs Value
//PART A
let originalFee = 35;
let saleFee = originalFee;
saleFee = 0;
show('Original Fee', originalFee);
show('Show final sale fee', saleFee);

//PART B
const parkA = {
  name: 'Joshua Tree',
  entranceFee: 30,
};
const parkB = parkA;
parkB.entranceFee = 0;

const parkAA = {
  park: 'Joshua Tree',
};
const parkBB = {
  park: 'Joshua Tree',
};
show('parkAA === parkBB', parkAA === parkBB);
show('parkA fee', parkA.entranceFee);
show('parkB fee', parkB.entranceFee);

//TASK 24
const myFavoritePark = {
  name: 'Yosemite National Park',
};

const myNewFavoritePark = Object.assign({}, myFavoritePark);
myNewFavoritePark.name = 'Sequioa National Park';
show('Updated my new favorite park using object assign', myNewFavoritePark);

const parkList = ['Joshua-tree Naional Park', 'Zion National Park'];
parkList.push('Yosemite National Park');
show('Pushed another park to my array', parkList);
