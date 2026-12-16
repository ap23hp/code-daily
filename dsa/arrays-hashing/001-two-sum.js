// 1. Two Sum
//


/*
Two Sum (#1) - Version 1: brute force

Approach: Use two loops to check every pair once. The inner loop starts at
i + 1, so I never use the same element twice or repeat a pair.
Time: O(n^2), because for each number I loop through the rest of the array.
Space: O(1), because I only store two indexes.
*/

function twoSum(nums, target) {
  // my code here
  
  for(let i=0;i<nums.length;i++){
  for(let j=i+1;j<nums.length;j++){
if(nums[i]+nums[j]===target){
  return [i,j]

  }
}

}}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 2, 4], 6)); // [1, 2]
console.log(twoSum([-1, -2, -3, -4, -5], -8)); // [2, 4]
console.log(twoSum([3, 3], 6)); // [0, 1] (edge case: same value twice)

/*
Two Sum (#1) - Version 2: remember seen numbers

Approach: Loop once. For each number, check if target - number was already seen.
If not, save the number and its index.
Time: O(n) on average, because there is one loop and each lookup is about O(1).
Space: O(n), because in the worst case I save almost every number.
*/
// function twoSumFast(nums, target) {
//  const seen={};

//   for(let i=0;i<nums.length;i++){
//     const need = target - nums[i];
//    if (need in seen) {
//       return [seen[need], i];
//     }
//     seen[nums[i]] = i;
//   }
// }
function twoSumFast(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];

    if (seen.has(need)) {
      return [seen.get(need), i];
    }

    seen.set(nums[i], i);
  }
}
// Why Map is the usual choice:

// It's made for key-value pairs, and has, get and set are easy to read.
// It keeps number keys as numbers. An object turns them into strings, so 2 becomes "2".
console.log("--- twoSumFast ---");
console.log(twoSumFast([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSumFast([2, 1, 7], 9));      // [0, 2] - not neighbours
console.log(twoSumFast([3, 2, 4], 6));      // [1, 2] - must not use 3 twice
console.log(twoSumFast([3, 3], 6));         // [0, 1] - same number twice
console.log(twoSumFast([1, 2], 10));        // undefined - no pair found