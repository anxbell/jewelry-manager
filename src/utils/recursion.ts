//this is a simple recursive function to count how many pieces are in stock .
export function countInStock(
    jewelry: { inStock: boolean }[], i = 0): number {    
    if (i >= jewelry.length) return 0;
    return (jewelry[i].inStock ? 1 : 0) + countInStock(jewelry, i + 1);
};
//jewelry is an array of objects with inStock boolean property
//i is the current index we are checking
//if i is greater than or equal to the length of the array, we have checked all items, return 0
//otherwise, check if the current item is in stock, add 1 if true, and call the function recursively for the next index.