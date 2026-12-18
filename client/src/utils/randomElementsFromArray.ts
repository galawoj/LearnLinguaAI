export default function randomElementsFromArray<T>(
  array: T[],
  numberOfRandEl: number
): T[] {
  if (array.length <= numberOfRandEl) {
    return array;
  } else {
    const duplicateArray = [...array];
    const randArray: T[] = [];

    for (let i = 0; i < numberOfRandEl; i++) {
      const randIndex = Math.floor(Math.random() * duplicateArray.length);
      randArray.push(duplicateArray[randIndex]);
      duplicateArray.splice(randIndex, 1);
    }

    return randArray;
  }
}
