# n8n Webhook Handler

This is a helper microservice designed to handle complex logic for **n8n** (or other low-code) workflows. While n8n is great for orchestration, complex business logic (like lead scoring algorithms) is often better managed in code.

## Use Case
1. **n8n Trigger**: Webhook receives generic contact form data.
2. **n8n HTTP Request**: Sends data to this service (`/score-lead`).
3. **Logic**: This service calculates a lead quality score.
4. **n8n Action**: n8n branches based on the returned score (e.g., Send to Sales vs. Add to Newsletter).

## Usage
1. Install: `npm install`
2. Run: `node index.js`
3. Test Payload:
```json
{
    "email": "ceo@bigcorp.com",
    "company_size": 100,
    "industry": "Tech"
}
```
