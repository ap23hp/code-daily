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
