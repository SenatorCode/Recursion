const fibonacci = (num) => {
  const result = [];
  const fib = (n) => {
    if (n < 2) {
      return n;
    } else {
      return fib(n - 1) + fib(n - 2);
    }
  };
  for (let i = 0; i < num; i++) {
    result.push(fib(i));
  }
  return result;
};

export { fibonacci };
