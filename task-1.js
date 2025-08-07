const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

let reversed = [];

for(let i = 0; i<colors.length;i++){
    console.log(i);
    reversed.unshift(colors[i]);
   console.log(reversed); 
}
