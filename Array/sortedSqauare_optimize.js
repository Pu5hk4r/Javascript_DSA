
function sortedSquared(array){
    const squared = new Array(array.length).fill(0);
    let leftpointer = 0;
    let rightpointer = array.length - 1;

    for(let i = array.length ; i  >= 0 ;i--){

       const leftsquared  = Math.pow(array[leftpointer] , 2);
       const rightsqaured = Math.pow(array[rightpointer] , 2);

        if(leftsquared > rightsqaured){
            squared[i] = leftsquared;
            leftpointer++;
        }
        else{
            squared[i] = rightsqaured;
            rightpointer--;
        }

    }

    return squared;
}

const Testcases = [                       //array is not sorted sorted array should be given 
    [],
    [-5,-3,-9,-11],
    [2,3,5,7],
    [-9,-5 ,0 ,2,10],
    [-2,-3, 0 ,-2,-2],
];

for(let i = 0 ;i<Testcases.length; i++){
    const input  = Testcases[i];
    const output = sortedSquared(input);
    console.log(`Test Case ${i + 1}:`);
    console.log(`Input: ${JSON.stringify(input)}`);
    console.log(`Output: ${JSON.stringify(output)}\n`);
}