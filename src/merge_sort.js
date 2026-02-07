const mergeSort = (array) => {
  if (array.length <= 1) {
    return array;
  }

  const midpoint = Math.floor(array.length / 2);
  const sortedLeftHalf = mergeSort(array.slice(0, midpoint));
  const sortedRightHalf = mergeSort(array.slice(midpoint));
  const result = [];
  let leftIndex = 0,
    rightIndex = 0;

  while (
    leftIndex < sortedLeftHalf.length &&
    rightIndex < sortedRightHalf.length
  ) {
    if (sortedLeftHalf[leftIndex] <= sortedRightHalf[rightIndex]) {
      result.push(sortedLeftHalf[leftIndex++]);
    } else {
      result.push(sortedRightHalf[rightIndex++]);
    }
  }
  return [
    ...result,
    ...sortedLeftHalf.slice(leftIndex),
    ...sortedRightHalf.slice(rightIndex),
  ];
};

export { mergeSort };
