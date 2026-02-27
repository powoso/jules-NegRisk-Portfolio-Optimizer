const prompt = require('prompt-sync')();

function calculateNegRisk() {
    let args = process.argv.slice(2);
    let noPrices = [];
    let investment = 100; // default 100 USDC

    if (args.length > 0) {
        // Find if the last argument is '--invest' or similar
        const investIndex = args.indexOf('--invest');
        if (investIndex !== -1 && investIndex < args.length - 1) {
            investment = parseFloat(args[investIndex + 1]);
            args.splice(investIndex, 2);
        }
        noPrices = args.map(arg => parseFloat(arg.replace(/,/g, '')));
    } else {
        console.log("Welcome to the NegRisk Calculator!");
        const pricesInput = prompt("Enter 'No' prices separated by space or comma: ");
        if (!pricesInput) {
            console.log("No prices entered. Exiting.");
            return;
        }
        noPrices = pricesInput.split(/[ ,]+/).map(p => parseFloat(p)).filter(p => !isNaN(p));

        const investInput = prompt("Enter total USDC to deploy (default 100): ");
        if (investInput) {
            const parsedInvest = parseFloat(investInput);
            if (!isNaN(parsedInvest)) investment = parsedInvest;
        }
    }

    if (noPrices.length < 2) {
        console.log("Error: Please provide at least two 'No' prices.");
        return;
    }

    const n = noPrices.length;
    let sumNo = 0;
    const syntheticYes = [];

    for (let i = 0; i < n; i++) {
        const p_no = noPrices[i];
        if (p_no < 0 || p_no > 1) {
            console.log(`Error: Invalid price ${p_no}. Prices must be between 0 and 1.`);
            return;
        }
        sumNo += p_no;
        syntheticYes.push(1 - p_no);
    }

    console.log(`\n--- NegRisk Analysis ---`);
    console.log(`Number of outcomes (n): ${n}`);
    console.log(`Sum of 'No' prices: ${sumNo.toFixed(4)}`);
    console.log(`Condition (n - 1): ${(n - 1).toFixed(4)}`);

    for (let i = 0; i < n; i++) {
        console.log(`Outcome ${i + 1} 'Synthetic Yes': ${syntheticYes[i].toFixed(4)}`);
    }

    if (sumNo > n - 1) {
        console.log(`\nCondition Met: Sum of 'No' prices (${sumNo.toFixed(4)}) is GREATER than n-1 (${n - 1}).`);
        console.log(`This indicates an arbitrage opportunity by buying 'Yes' shares (selling 'No' shares).`);

        // Total cost to buy 1 Synthetic Yes for each outcome
        const costFor1USDC = n - sumNo;
        // Payout is exactly 1 USDC. Net payout after 2% platform fee
        const netPayoutFor1USDC = 1 * (1 - 0.02);

        if (costFor1USDC < netPayoutFor1USDC) {
            console.log(`\nArbitrage confirmed! Cost is ${costFor1USDC.toFixed(4)} USDC for a guaranteed net payout of ${netPayoutFor1USDC.toFixed(4)} USDC.`);

            // To deploy exactly 'investment' USDC total:
            // investment = multiplier * costFor1USDC
            const multiplier = investment / costFor1USDC;

            console.log(`\n--- Deployment Strategy for ${investment} USDC ---`);
            let totalCost = 0;
            const amountsToDeploy = [];
            for (let i = 0; i < n; i++) {
                const amount = multiplier * syntheticYes[i];
                amountsToDeploy.push(amount);
                totalCost += amount;
                console.log(`Amount to deploy to Outcome ${i + 1} 'No' position (buying Yes): ${amount.toFixed(4)} USDC`);
            }

            const grossPayout = multiplier * 1;
            const netPayout = grossPayout * (1 - 0.02);
            const netProfit = netPayout - totalCost;

            console.log(`\nTotal Cost: ${totalCost.toFixed(4)} USDC`);
            console.log(`Guaranteed Gross Payout: ${grossPayout.toFixed(4)} USDC`);
            console.log(`Guaranteed Net Payout (after 2% fee): ${netPayout.toFixed(4)} USDC`);
            console.log(`Guaranteed Net Profit: ${netProfit.toFixed(4)} USDC (${((netProfit/totalCost)*100).toFixed(2)}% ROI)`);

        } else {
            console.log(`\nArbitrage NOT profitable after 2% platform fee.`);
            console.log(`Cost to guarantee 1 USDC payout: ${costFor1USDC.toFixed(4)} USDC`);
            console.log(`Net payout after fee: ${netPayoutFor1USDC.toFixed(4)} USDC`);
        }

    } else {
        console.log(`\nCondition Not Met: Sum of 'No' prices (${sumNo.toFixed(4)}) is NOT greater than n-1 (${n - 1}).`);
        console.log(`No risk-free profit can be guaranteed by deploying to 'No' positions (buying Yes).`);
    }
}

calculateNegRisk();
