# Google Sheets Setup Guide

This guide will help you set up Google Sheets to store raffle entries.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "Last Meal Raffle Entries"
4. Set up the header row in row 1 with these columns:
   - **Timestamp** (Column A)
   - **Name** (Column B)
   - **Email** (Column C)
   - **Year** (Column D)
   - **Dream Meal** (Column E)
   - **Paid** (Column F)

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** > **Apps Script**
2. Delete any default code
3. Copy the entire contents of `google-apps-script.js` from this project
4. Paste it into the Apps Script editor
5. Click **Save** (💾) and give your project a name (e.g., "Raffle Form Handler")

## Step 3: Deploy as Web App

1. In the Apps Script editor, click **Deploy** > **New deployment**
2. Click the gear icon (⚙️) next to "Select type" and choose **Web app**
3. Fill in the deployment settings:
   - **Description**: "Raffle entry form handler" (optional)
   - **Execute as**: **Me** (your Google account)
   - **Who has access**: **Anyone** (important!)
4. Click **Deploy**
5. You may be prompted to authorize the script:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** > **Go to [Project Name] (unsafe)**
   - Click **Allow**
6. Copy the **Web app URL** that appears (it will look like: `https://script.google.com/macros/s/.../exec`)

## Step 4: Configure Environment Variable

1. Create a `.env` file in the root of your project (if it doesn't exist)
2. Add your Google Sheets web app URL:

```env
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

Replace `YOUR_SCRIPT_ID` with the actual script ID from your deployment URL.

3. **Important**: Add `.env` to your `.gitignore` file to keep your URL private
4. For Vercel deployment, add the environment variable in Vercel:
   - Go to your project settings in Vercel
   - Navigate to **Settings** > **Environment Variables**
   - Add `VITE_GOOGLE_SHEETS_URL` with your web app URL
   - Redeploy your application

## Step 5: Test the Integration

1. Start your development server: `npm run dev`
2. Fill out the form and submit an entry
3. Check your Google Sheet - you should see a new row with the entry data
4. If it doesn't work, check the browser console for errors

## Troubleshooting

### 403 Error (Forbidden)

If you see a 403 error in the browser console, follow these steps:

1. **Authorize the Script**:
   - In Apps Script editor, click **Run** > **test** (or any function)
   - You'll be prompted to authorize the script
   - Click **Authorize access** > **Advanced** > **Go to [Project Name] (unsafe)**
   - Click **Allow**
   - You may need to do this multiple times for different permissions

2. **Create a New Deployment**:
   - After authorization, you **must** create a new deployment
   - Go to **Deploy** > **Manage deployments**
   - Click the pencil icon (✏️) next to your deployment
   - Click **New version**
   - Click **Deploy**
   - **Important**: The URL might change - update your `.env` file with the new URL

3. **Check Deployment Settings**:
   - Make sure "Execute as" is set to **"Me"**
   - Make sure "Who has access" is set to **"Anyone"** (not "Anyone with Google account")
   - These settings are critical for the script to work

4. **Verify the Script Has Permissions**:
   - In Apps Script editor, check if there are any permission warnings
   - The script needs permission to access your Google Sheet
   - You may need to grant additional permissions

5. **Test the Script Manually**:
   - In Apps Script editor, run the `test()` function
   - Check the execution log for any errors
   - Check your Google Sheet to see if the test entry was added

### Entries not appearing in Google Sheet

1. **Check the web app URL**: Make sure it's correct in your `.env` file
2. **Check deployment settings**: Ensure "Who has access" is set to "Anyone"
3. **Check the sheet columns**: Make sure the header row matches the script (Timestamp, Name, Email, Year, Dream Meal, Paid)
4. **Check browser console**: Look for any error messages
5. **Test the script**: In Apps Script editor, run the `test()` function to verify it works
6. **Check execution log**: In Apps Script editor, check the execution log for any errors

### CORS Errors

The script uses `no-cors` mode, so you won't see response data in the browser console. This is normal - the data is still being sent to Google Sheets.

### Permission Errors

If you get permission errors:
1. Make sure "Execute as" is set to "Me"
2. Make sure "Who has access" is set to "Anyone"
3. Re-authorize the script if needed

## Updating the Script

If you need to update the script:
1. Make changes in the Apps Script editor
2. Click **Deploy** > **Manage deployments**
3. Click the pencil icon (✏️) next to your deployment
4. Click **New version** (optional - you can also update the existing version)
5. Click **Deploy**
6. The URL remains the same - no need to update your `.env` file

## Security Notes

- The web app URL is public, but it only accepts POST requests
- The script validates the data structure
- You can add additional validation in the Apps Script if needed
- Consider adding rate limiting if you expect many submissions

## Viewing Entries

Entries will appear in your Google Sheet in real-time as users submit the form. You can:
- Sort and filter entries
- Export to CSV
- Set up email notifications (using Apps Script triggers)
- Create charts and analytics
- Share the sheet with team members (read-only)

## Next Steps

1. Set up email notifications when new entries are received
2. Create a system to track payment status
3. Set up automated reminders for unpaid entries
4. Create a dashboard to view entry statistics

