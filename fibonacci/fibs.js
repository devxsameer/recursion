function fibonacciIterative(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  let list = [0, 1];
  for (let i = 2; i < n; i++) {
    list.push(list[list.length - 1] + list[list.length - 2]);
  }
  return list;
}
console.log(fibonacciIterative(10));
