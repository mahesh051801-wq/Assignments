function evaluateLoan(
    customerName: string,
    creditScore: number,
    income: number,
    isEmployed: boolean,
    dbtRatios: number,

): void {
    if (creditScore > 750) {
        console.log("credit score is excellent: loan is approved automatically");
    } else if(creditScore >= 650){
        if (income >= 50000) {
            if (isEmployed) {
                if (dbtRatios < 40) {
                    console.log("All requirements are met & loan can be approved");
                }
                else {
                    console.log("loan rejected bcoz dbt ratio is high");
                }
            }
            else {
                console.log("loan rejected bcoz customer is unemployed");
            }
        }
        else {
            console.log("loan rejected bcoz income is less than 50000");
        }
    } 
else {
        console.log("loan rejected bcoz CS is less than 650");
    }
};

export{};


// TC#1 - for loan approve automatically
evaluateLoan(
    "vmk",
    608,
    55000,
    true,
    30.9,
)
/* 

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
 */