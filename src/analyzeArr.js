export default function analyzeArray(arr){
   let min = arr[0]
   let max = arr[0]
   let totalSum = 0
   let length = arr.length

   for(let item of arr){
    if (item < min){
        min = item
    }

    if ( item > max ){
        max = item
    }

    totalSum += item
   }

   const average = totalSum/length;



   return {"average": average, "min": min, "max": max, "length": length}
}