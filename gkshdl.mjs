function hanoi(cont,from,to,temp){
    if(cont==0) return;
    hanoi(cont-1,from,temp,to);
    console.log(`원반 ${cont}을 ${from}에서 ${to}로 이동`);
    hanoi(cont-1,temp,to,from);
}
hanoi(10,"A","C","B");