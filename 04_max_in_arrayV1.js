const nums = [3, 17, 9, 42, 5];

function maxArr(arr) {
  let max = arr[0];
  for (let i = 1; i < nums.length; i++) {
    max < arr[i] ? (max = arr[i]) : "";
  }
  return max;
}

console.log(maxArr(nums));
