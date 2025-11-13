# Eat Your Last Meal - Raffle Website

A dark, macabre-themed one-page website for a gourmet raffle where participants can enter to win their dream "last meal."

## Features

- **Hero Section**: Dramatic header with "EAT YOUR LAST MEAL" title and splash image background
- **About Section**: Explains the raffle concept and No Kid Hungry charity donation
- **Entry Form**: Collects name, email, year, and dream meal description
- **Email Validation**: Real-time email format validation with error messages
- **Google Sheets Integration**: Stores entries in Google Sheets (perfect for Vercel hosting)
- **Payment Integration**: Venmo link for $5 entry fee

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Configuration

### Google Sheets Setup

**IMPORTANT:** Before deploying, you need to set up Google Sheets integration to store entries.

1. Follow the detailed guide in `GOOGLE_SHEETS_SETUP.md`
2. Create a Google Sheet with columns: Timestamp, Name, Email, Year, Dream Meal, Paid
3. Create a Google Apps Script using `google-apps-script.js`
4. Deploy the script as a web app
5. Create a `.env` file in the root directory:
   ```env
   VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
6. For Vercel deployment, add `VITE_GOOGLE_SHEETS_URL` as an environment variable in Vercel project settings

**Note:** If the Google Sheets URL is not configured, entries will be saved to localStorage (development only).

### Update Venmo Link

**IMPORTANT:** You need to update the Venmo payment link with your actual Venmo URL.

1. Open `src/components/EntryForm.jsx`
2. Find the Venmo link around line 223:
3. Replace `https://venmo.com/` with your actual Venmo payment URL, for example:
   - `https://venmo.com/YOUR_USERNAME`
   - Or use a Venmo payment link: `https://account.venmo.com/pay?recipients=YOUR_USERNAME&amount=5&note=Last%20Meal%20Raffle`
4. The link opens in a new tab when users click the payment button after submitting the form

### Email Validation

The form includes real-time email validation:
- Validates email format on blur (when user leaves the field)
- Shows error message if email format is invalid
- Validates email before form submission
- Error message: "Please enter a valid email address"

### Adding Payment Processing

For a more integrated payment solution, you can:

1. **Stripe**: Integrate Stripe Checkout for embedded payment processing
2. **PayPal**: Add PayPal payment buttons
3. **Square**: Use Square payment integration

These would require backend setup and API keys.

## Customization

- Colors: Edit `tailwind.config.js` to modify the color scheme
- Content: Update text in `src/components/About.jsx` and `src/components/Header.jsx`
- Styling: Modify Tailwind classes in component files

## Technologies

- React 18
- Vite
- Tailwind CSS
- React DOM
