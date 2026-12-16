// 217. Contains Duplicate
//
// Approach:
// Time: O(n^2), because I compare each number with the rest of the array
// Space: O(1), because I only store two indexes

function containsDuplicate(nums) {
for(let i=0;i<nums.length;i++){
  for(let j=i+1;j<nums.length;j++){
    if(nums[i]===nums[j]){
return true
    }
  }

}
 return false
}

console.log("--- containsDuplicate ---");
console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3]));    // false
console.log(containsDuplicate([5, 5]));       // true
console.log(containsDuplicate([7]));          // false - one number
console.log(containsDuplicate([]));           // false - empty array

// Version 2: remember seen numbers with a Set
//
// Approach: Loop once. If the number is already in the Set, return true. If not, add it.
// Time: O(n) on average, because there is one loop and each Set lookup is about O(1)
// Space: O(n), because the Set can hold every number if there are no duplicates

function containsDuplicateFast(nums) {
  const seen = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (seen.has(nums[i])) {
      return true;
    }
    seen.add(nums[i]);
  }

  return false;
}

console.log("--- containsDuplicateFast ---");
console.log(containsDuplicateFast([1, 2, 3, 1])); // true
console.log(containsDuplicateFast([1, 2, 3]));    // false
console.log(containsDuplicateFast([5, 5]));       // true
console.log(containsDuplicateFast([1, 2, 2]));    // true - duplicate isn't the first number
console.log(containsDuplicateFast([7]));          // false - one number
console.log(containsDuplicateFast([]));           // false - empty array