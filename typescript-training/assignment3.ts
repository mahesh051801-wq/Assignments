function evaluateLoan(
    customerName: string,
    creditScore: number,
    income: number,
    isEmployed: Boolean,
    dbtRatio: number

): void {
    console.log("loan evaluation result is for:" + customerName);

    if (creditScore > 750) {
        console.log("loan can be approved automatically")
    } else if (creditScore >= 650) {
        if (income >= 50000) {
            if (isEmployed) {
                if (dbtRatio < 40) {
                    console.log("Loan Approved: Meets all criteria")
                } else {
                    console.log("Loan Denied: Debt-to-Income ratio is too high.")
                }

            } else {
                console.log("Loan Denied: Customer is not employed.");
            }

        }
        else {
            // If income is less than $50,000, deny the loan
            console.log("Loan Denied: Income is less than required.");
        }

    }
    else {
        console.log("Creditscore is less than 750: loan can be rejected");
    }
}

// TC#1 - for loan approve automatically
evaluateLoan(
    "vmk",
    608,
    55000,
    true,
    30.9,
)



// TC#2 - for multiple checks
evaluateLoan(
    "vmk1",
    657,
    50001,
    true,
    34,
)

// TC#3 - for loan rejection
evaluateLoan(
    "vmk2",
    749,
    49999,
    true,
    39.1,
)
 


