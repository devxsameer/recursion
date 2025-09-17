function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  let firstHalf = mergeSort(arr.slice(0, mid));
  let secondHalf = mergeSort(arr.slice(mid));
  return merge(firstHalf, secondHalf);
}
function merge(left, right) {
  let sorted = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      sorted.push(left[i]);
      i++;
    } else {
      sorted.push(right[j]);
      j++;
    }
  }

  return sorted.concat(left.slice(i)).concat(right.slice(j));
}
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, -5]));
