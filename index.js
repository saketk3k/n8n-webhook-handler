const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// POC: Lead Scoring Logic
// In n8n, you would use the HTTP Request node to POST to this endpoint.
app.post('/score-lead', (req, res) => {
    const { email, company_size, industry } = req.body;

    console.log(`Received scoring request for: ${email}`);

    let score = 0;

    // Rules engine
    if (email && !email.includes('gmail.com') && !email.includes('yahoo.com')) {
        score += 20; // Corporate email bonus
    }

    if (company_size > 50) score += 30;
    if (industry === 'Tech') score += 25;

    const response = {
        email,
        score,
        grade: score > 50 ? 'A' : 'B',
        timestamp: new Date().toISOString()
    };

    console.log(`Calculated Score: ${score}`);
    res.json(response);
});

app.get('/health', (req, res) => {
    res.json({ status: 'active' });
});

app.listen(PORT, () => {
    console.log(`n8n Helper Service running on port ${PORT}`);
});
