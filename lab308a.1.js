//Part 1
let counter = 0;
increaseCounter(counter);

function increaseCounter(c) {
    try {
        // Start recursion
        increaseCounter(++counter);

    } catch (error) {
        // Print the error message
        console.log("Error:", error.message, "\nMaximum call stack size:", counter);
    }
}

//Part 2

const output = document.createElement("div");
document.body.appendChild(output);

function showPrimes(n, current = 2) {

    if (current > n) {
        alert("Finished!");
        return;
    }

    let prime = true;

    for (let i = 2; i < current; i++) {
        if (current % i === 0) {
            prime = false;
        }
    }

    if (prime) {
        const number = document.createElement("p");
        number.textContent = current;
        output.appendChild(number);
    }

    setTimeout(function () {
        showPrimes(n, current + 1);
    }, 0);
}

showPrimes(10000);