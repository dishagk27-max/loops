
let n = 5;

for (let i = n; i >= 1; i--) {
    let space = "";
    let star = "";

    for (let j = 1; j <= n - i; j++) {
        space += " ";
    }

    for (let k = 1; k <= 2 * i - 1; k++) {
        star += "*";
    }

    console.log(space + star);
}