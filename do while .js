
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter number: ", function(num) {
    let n = parseInt(num);
    let i = 1;

    do {
        let space = "";
        let star = "";

        let j = 1;
        do {
            space += " ";
            j++;
        } while (j <= n - i);

        let k = 1;
        do {
            star += "*";
            k++;
        } while (k <= (2 * i - 1));

        console.log(space + star);
        i++;
    } while (i <= n);

    rl.close();
});