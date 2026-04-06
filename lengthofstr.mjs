function lengthOfStr(str) {
    if (str.length === 0) return 0;
    return 1 + lengthOfStr(str.slice(0, -1));
}

let str = "abcde";
console.log(lengthOfStr(str)); 