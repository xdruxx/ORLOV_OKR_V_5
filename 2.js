let n = 7;
let factorial = 1;

for (let i = 1; i <= n; i++) {
    factorial *= i;
}

console.log(`Факториал числа ${n} = ${factorial}`);