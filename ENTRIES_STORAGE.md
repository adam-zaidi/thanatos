# Storing Raffle Entries

Currently, entries are stored in the browser's `localStorage` for development purposes. For production, you'll want to implement a proper storage solution.

## Current Implementation (localStorage)

Entries are saved to the browser's localStorage with the following structure:
```json
{
  "id": 1234567890,
  "name": "John Doe",
  "year": "Senior",
  "dreamMeal": "A perfectly seared steak...",
  "timestamp": "2024-11-12T17:00:00.000Z",
  "paid": false
}
```

**To view entries in localStorage:**
1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Click on Local Storage
4. Look for `raffleEntries` key

**Note:** localStorage is only stored in the user's browser and is not accessible to you. This is for development/testing only.

## Production Options

### Option 1: FormSpree (Recommended - Easiest)

FormSpree is a form backend service that sends entries to your email.

1. Sign up at https://formspree.io/
2. Create a new form
3. Get your form endpoint (e.g., `https://formspree.io/f/YOUR_FORM_ID`)
4. Update `EntryForm.jsx`:

```javascript
await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: formData.name,
    year: formData.year,
    dreamMeal: formData.dreamMeal,
    timestamp: new Date().toISOString()
  })
})
```

### Option 2: Google Sheets

Store entries directly in a Google Sheet.

1. Create a Google Sheet
2. Use Google Apps Script or a service like SheetDB
3. Or use a library like `react-google-sheets-api`

### Option 3: Backend API

Create your own backend (Node.js, Python, etc.) to:
- Store entries in a database
- Send email notifications
- Track payment status
- Manage the raffle

Example endpoints:
- `POST /api/entries` - Submit entry
- `GET /api/entries` - View all entries
- `PATCH /api/entries/:id/payment` - Mark entry as paid

### Option 4: Firebase/Supabase

Use a backend-as-a-service:
- **Firebase Firestore**: Free tier available
- **Supabase**: Open-source Firebase alternative
- Both provide database, authentication, and storage

### Option 5: Email Service (EmailJS)

Send entries directly to your email using EmailJS.

1. Sign up at https://www.emailjs.com/
2. Create an email template
3. Configure the service
4. Update `EntryForm.jsx` to use EmailJS SDK

## Recommended Setup for Production

1. **Use FormSpree** to receive entries via email (simplest)
2. **Or set up a Google Sheet** to track all entries in one place
3. **Add payment verification** - Check if payment was completed before considering entry valid
4. **Set up email notifications** - Get notified when someone enters
5. **Create an admin page** - View all entries (optional)

## Example: Updating EntryForm.jsx for FormSpree

Replace the localStorage code in `handleSubmit` with:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  setIsSubmitting(true)
  setError('')

  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        year: formData.year,
        dreamMeal: formData.dreamMeal,
        timestamp: new Date().toISOString(),
      })
    })

    if (!response.ok) {
      throw new Error('Failed to submit entry')
    }

    setSubmitted(true)
  } catch (err) {
    console.error('Error submitting entry:', err)
    setError('There was an error submitting your entry. Please try again.')
  } finally {
    setIsSubmitting(false)
  }
}
```

## Payment Tracking

Currently, payment status is not automatically tracked. To track payments:

1. **Venmo Business Account**: Use Venmo's API to verify payments
2. **Manual Verification**: Check Venmo manually and update entries
3. **Payment Webhook**: Set up a webhook (requires backend) to verify payments automatically
4. **Stripe/PayPal**: Use payment APIs that provide webhooks for payment confirmation

## Next Steps

1. Choose a storage solution (FormSpree recommended for simplicity)
2. Update the `handleSubmit` function in `EntryForm.jsx`
3. Test the form submission
4. Set up email notifications
5. Create a system to track which entries have paid

