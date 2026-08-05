const nums = [3, 17, 9, 42, 5];
function maxArr(arr) {
  if (arr.length === 0) return undefined;

  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

// Time Complexity: O(n) (ek hi baar array traverse hota hai)
// Space Complexity: O(1) (extra memory constant hai)
