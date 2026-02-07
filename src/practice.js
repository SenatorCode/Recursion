function collatzSteps(n) {
  if (n === 1) return 0;
  if (n % 2 === 0) {
    return 1 + collatzSteps(n / 2);
  } else {
    return 1 + collatzSteps(3 * n + 1);
  }
}

function factorial(n) {
  if (n === 1 || n === 0) return 1;

  return n * factorial(n - 1);
}

function contains(object, value) {
  for (let key in object) {
    if (
      object[key] === value ||
      (Number.isNaN(object[key]) && Number.isNaN(value))
    ) {
      return true;
    }
    if (typeof object[key] === "object") {
      if (contains(object[key], value)) {
        return true;
      }
    }
  }
  return false;
}

const totalIntegers = (obj) => {
  let total = 0;
  if (Array.isArray(obj)) {
    obj.forEach((element) => {
      if (typeof element === "number" && Number.isInteger(element)) {
        total += 1;
      } else if (Array.isArray(element)) {
        const result = totalIntegers(element);
        total += result;
      } else if (typeof element === "object" && element !== null) {
        total += totalIntegers(element);
      }
    });
    return total;
  } else if (typeof obj === "object") {
    const values = Object.values(obj);
    return totalIntegers(values);
  } else return undefined;
};

const permutations = function (array, index = 0, results = []) {
  if (index == array.length) {
    results.push([...array]);
    return results;
  }

  for (let i = index; i < array.length; i++) {
    [array[index], array[i]] = [array[i], array[index]];
    permutations(array, index + 1, results);
    [array[index], array[i]] = [array[i], array[index]];
  }

  return results;
};

const pascal = (counter) => {
  const currentLine = [1];
  if (counter === 1) {
    return currentLine;
  }

  const previousLine = pascal(counter - 1);
  previousLine.forEach((number, i) => {
    const rightNeighbor = previousLine[i + 1] ?? 0;
    currentLine.push(number + rightNeighbor);
  });

  return currentLine;
};

export {
  collatzSteps,
  factorial,
  contains,
  totalIntegers,
  permutations,
  pascal,
};
