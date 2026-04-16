let num = 7;
let primo = true;

if (num <= 1) {
    primo = false;
} else {
    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            primo = false;
            break;
        }
    }
}

if (primo) {
    console.log("Primo");
} else {
    console.log("Não é primo");
}