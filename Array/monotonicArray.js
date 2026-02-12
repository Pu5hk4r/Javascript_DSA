// An array is monotonic if it is either monotone increasing or monotone decreasing. An array is monotone increasing 
// if all its elements from left to right are non-decreasing. An array is monotone decreasing 
// if all  its elements from left to right are non-increasing.
// Given an integer array return true if the given array is monotonic, or false otherwise.


//TC = O(n)  SC = O(1)


const monotonic_array =  function(array){

    const first = 0;
    const second =  array[array.length - 1];

    //case 1 checking if all elements are same [3,3,3,3]=> true

    if(first == second){

        for(let i = 0; i < array.length - 1 ;i++){
            if(array[i+1] != array[i]) return false;
        }
    }
    
    // case 2: [1,2,2,3,4]=> true

    else if(first < second){

        for(let i = 0 ;i <array.length - 1 ;i++){
            if(array[i+1] < array[i]) return false;

        }

    }

    else {
        for(let i= 0;i<array.length-1;i++){
            if(array[i+1] > array[i]) return false;
        }
    }

    return true;
}

const array = [
    [6,5,4,4],
    [9],
    [0],
    [-1,1,2,3,5,78],
    [5,5,5,5,5],
    [100,99,56,34,23,-90],
    [12,15,13,24],

];

for(let i=0;i<array.length;i++){
    const input = array[i];
    const output = monotonic_array(input);

    console.log(`Testcase ${i+1}:`);
    console.log(`Input ${JSON.stringify(input)}`);
    console.log(`Output ${JSON.stringify(output)}`);
    console.log(`---------------------------------------------`)

}