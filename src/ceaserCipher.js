export default function cipher(str, fac){
    const asciiCodes = getAsciiCodeArr(str)

    const codesWithFacAdded = getEncryptedStr(asciiCodes, fac)

    return codesWithFacAdded.map(item => String.fromCharCode(item)).join('')
}

function getAsciiCodeArr(str){
    return str.split('').map(char => char.charCodeAt(0));
}

function getEncryptedStr(arr, fac){
    let temp = []

    for(let item of arr){

        if(item >= 65 && item <= 90){
            const codeWithFacAdded = item + fac;
            temp.push(codeWithFacAdded <= 90 ? codeWithFacAdded : ( codeWithFacAdded - 90 ) + 65);
        }
        else if (item >= 97 && item <= 122){
            const codeWithFacAdded = item + fac;
            temp.push(codeWithFacAdded <= 122 ? codeWithFacAdded : ( codeWithFacAdded - 122 ) + 97);
        }

        else{
            temp.push(item)
        }
    }

    return temp
}




