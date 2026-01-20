let transactions: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];

let totalCredits: number = 0;
let totalDebits: number = 0;
let totalCreditAmount: number = 0;
let totalDebitAmount: number = 0;
let suspiciousTransactions: number = 0;


for (let amount of transactions) {

    if (amount > 0) {
        totalCredits++;
        totalCreditAmount += totalCreditAmount;

        if (amount > 10000) {
            console.log(`Suspicious credit transaction  Amount: ${amount}`);
            suspiciousTransactions++;
        }
        else {
            totalDebits++;
            totalDebitAmount -= totalDebitAmount;
        }

        if (amount < -10000) {
            console.log("suspicious debit transaction amount:" + amount);
            suspiciousTransactions++;

        }

    }
}

const finalBalance: number = totalCreditAmount - totalDebitAmount;

console.log("----- Transaction Summary -----");
console.log("Total number of credit transactions:", totalCredits);
console.log("Total number of debit transactions:", totalDebits);
console.log("Total amount credited:", totalCreditAmount);
console.log("Total amount debited:", totalDebitAmount);
console.log("Final remaining amount in the account:", finalBalance);
console.log("Total number of suspicious transactions:", suspiciousTransactions);

export{};