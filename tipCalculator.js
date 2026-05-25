// tipCalculator.js - A simple I/O tip calculatorS
// Run with: node tipCalculator.js


const readline = require("readline");

// set up readline for console input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Helper: ask a question and return a Promise with the answer
function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => resolve(answer));
    });
}

// Core calculation function
function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => resolve(answer));

    });
}

// Core calculation function
function calculateTip(billAmount, tipPercent, numPeople) {
    const tipAmount = billAmount * (tipPercent / 100);
    const totalBill = billAmount + tipAmount;
    const perPerson = totalBill / numPeople;

    return { tipAmount, totalBill, perPerson };
}

// main program
async function main() {
    console.log("\n TIP CALCULATOR\n" + "=".repeat(30));

    // -- INPUTS --
    const billInput = await ask("Enter the bill amount ($): ");
    const tipInput = await ask("Enter tip percentage (e.g. 15 for 15%): ");
    const peopleInput = await ask("How many people are splitting the bill? ");

    //  Parse inputs to numbers
    const bill = parseFloat(billInput);
    const tip = parseFloat(tipInput);
    const people = parseInt(peopleInput);

    // Validate inputs
    if (isNaN(bill) || bill <= 0) {
        console.log("Invalid bill amount.Please enter a positive number.");
        rl.close();
        return;
    }
    if (isNaN(tip) || tip < 0) {
        console.log("INVALID tip percentage. Please enter 0 or higher.");
        rl.close();
        return;
    }
    if (isNaN(people) || people < 1) {
        console.log("Invalid number of people. Must be at least 1.");
        rl.close();
        return;
    }

    // -- CALCULATE --

    const { tipAmount, totalBill, perPerson } = calculateTip(bill, tip, people);

    // -- OUTPUT --
    console.log("\n" + "=".repeat(30));
    console.log("RESULTS");
    console.log("=".repeat(30));
    console.log(`Bill Amount: $${bill.toFixed(2)}`);
    console.log(`Tip(${tip}%): $${tipAmount.toFixed(2)}`);
    console.log(`Total Bill: $${totalBill.toFixed(2)}`);
    if (people > 1) {
        console.log(`Per Person: $${perPerson.toFixed(2)} (${people} people)`);
    }
    console.log("=".repeat(30) + "\n");

    rl.close();
}
main();
