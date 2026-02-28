const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/calculate', (req, res) => {
    let { noPrices, investment } = req.body;

    if (!investment || isNaN(investment)) {
        investment = 100;
    }

    if (!Array.isArray(noPrices) || noPrices.length < 2) {
        return res.status(400).json({ error: "Please provide at least two 'No' prices." });
    }

    // Convert and validate prices
    noPrices = noPrices.map(p => parseFloat(p));

    const n = noPrices.length;
    let sumNo = 0;
    const syntheticYes = [];

    for (let i = 0; i < n; i++) {
        const p_no = noPrices[i];
        if (isNaN(p_no) || p_no < 0 || p_no > 1) {
            return res.status(400).json({ error: `Invalid price ${noPrices[i]}. Prices must be between 0 and 1.` });
        }
        sumNo += p_no;
        syntheticYes.push(1 - p_no);
    }

    const conditionMet = sumNo > n - 1;
    let arbitrageResult = null;
    const feeRate = 0.02;

    if (conditionMet) {
        const costFor1USDC = n - sumNo;
        const netPayoutFor1USDC = 1 * (1 - feeRate);

        if (costFor1USDC < netPayoutFor1USDC) {
            const multiplier = investment / costFor1USDC;
            const amountsToDeploy = [];
            let totalCost = 0;

            for (let i = 0; i < n; i++) {
                const amount = multiplier * syntheticYes[i];
                amountsToDeploy.push(amount);
                totalCost += amount;
            }

            const grossPayout = multiplier * 1;
            const netPayout = grossPayout * (1 - feeRate);
            const netProfit = netPayout - totalCost;
            const roi = (netProfit / totalCost) * 100;

            arbitrageResult = {
                profitable: true,
                costFor1USDC,
                netPayoutFor1USDC,
                multiplier,
                amountsToDeploy,
                totalCost,
                grossPayout,
                netPayout,
                netProfit,
                roi
            };
        } else {
            arbitrageResult = {
                profitable: false,
                costFor1USDC,
                netPayoutFor1USDC
            };
        }
    }

    res.json({
        n,
        sumNo,
        conditionMet,
        conditionValue: n - 1,
        syntheticYes,
        arbitrageResult
    });
});

app.listen(port, () => {
    console.log(`NegRisk Calculator API listening at http://localhost:${port}`);
});
