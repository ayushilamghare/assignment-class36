let arr= [6,4,7,3,8,2,1,5];

let largest = arr[0];
let secondLargest = arr[0];
let thirdLargest = arr[0];
let forthLargest = 0;


for(let i=0; i< arr.length; i++){
    if(arr[i] > largest){
        largest = arr[i]
    }
}

for(let i=0; i< arr.length; i++){
    if(arr[i] > secondLargest && arr[i] < largest){
        secondLargest = arr[i]
    }
}

for(let i=0; i< arr.length; i++){
    if(arr[i] > thirdLargest && arr[i] < secondLargest){
        thirdLargest = arr[i]
    }
}

for(let i=0; i< arr.length; i++){
    if(arr[i] > forthLargest && arr[i] < thirdLargest){
        forthLargest = arr[i]
    }
}
console.log("Largest element in the " , arr , "is" , largest)
console.log("second largest element in the " , arr , "is" , secondLargest)
console.log("Third largest element in the " , arr , "is" , thirdLargest)
console.log("Forth largest element in the " , arr , "is" , forthLargest)

