let arr= [6,4,7,3,8,2,1,5];

let largest = arr[0];

for(let i=0; i< arr.length; i++){
    if(arr[i] > largest){
        largest = arr[i]
    }
}

console.log("Largest element in the " , arr , "is" , largest)