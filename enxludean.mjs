function enxludean( a, b) {
    while (true) {
        let temp = b;
        b = a%b;
        a = temp;
        if(b == 0) break;
    }
    return a;
}

let answer = enxludean(1024,24);
console.log(answer);


