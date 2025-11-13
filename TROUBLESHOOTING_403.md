# Fixing 403 Error with Google Sheets Integration

## Quick Fix Steps

### Step 1: Authorize the Script

1. Open your Google Apps Script project
2. Click **Run** > Select any function (like `test`)
3. Click **Authorize access**
4. Select your Google account
5. Click **Advanced** > **Go to [Project Name] (unsafe)**
6. Click **Allow**
7. Grant all requested permissions

### Step 2: Create a New Deployment

**CRITICAL**: After authorizing, you MUST create a new deployment:

1. Go to **Deploy** > **Manage deployments**
2. Click the pencil icon (✏️) next to your existing deployment
3. Click **New version** (important!)
4. Verify settings:
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (not "Anyone with Google account")
5. Click **Deploy**
6. Copy the NEW web app URL
7. Update your `.env` file with the new URL:
   ```env
   VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/NEW_SCRIPT_ID/exec
   ```
8. Restart your dev server: `npm run dev`

### Step 3: Test the Script

1. In Apps Script editor, click **Run** > **test**
2. Check the execution log for errors
3. Check your Google Sheet - you should see a test entry
4. If the test works, the web app should work too

## Common Issues

### Issue: Still getting 403 after authorization

**Solution**: 
- Make sure you created a NEW deployment version after authorization
- Old deployment versions don't have the new permissions
- The URL might have changed - update your `.env` file

### Issue: "Who has access" is grayed out

**Solution**:
- This happens if you haven't authorized the script yet
- Authorize first, then create a new deployment
- You should be able to change "Who has access" to "Anyone"

### Issue: Script runs in editor but not from web app

**Solution**:
- Make sure "Execute as" is set to "Me" (not "User accessing the web app")
- Create a new deployment version after changing this setting
- The old deployment still uses the old settings

### Issue: Entries not appearing in sheet

**Solution**:
- Check the execution log in Apps Script editor
- Make sure you're using the correct sheet (the one where the script is bound)
- Verify the column headers match: Timestamp, Name, Email, Year, Dream Meal, Paid
- Check if there are any errors in the log

## Alternative: Use GET instead of POST

If POST requests continue to fail, you can modify the script to accept GET requests:

```javascript
function doGet(e) {
  // Same code as doPost, but get data from e.parameter
  const data = {
    name: e.parameter.name || '',
    email: e.parameter.email || '',
    year: e.parameter.year || '',
    dreamMeal: e.parameter.dreamMeal || '',
    timestamp: e.parameter.timestamp || new Date().toISOString(),
    paid: e.parameter.paid === 'true' || false
  };
  
  // Rest of the code...
}
```

Then update your form to use GET (though POST is recommended for form data).

## Still Not Working?

1. **Check the Apps Script execution log**:
   - Go to Apps Script editor
   - Click **Execution** tab
   - Look for errors or warnings

2. **Verify the sheet is accessible**:
   - Make sure the Google Sheet is not in a restricted folder
   - Make sure your Google account has access to the sheet

3. **Try a fresh deployment**:
   - Delete the old deployment
   - Create a completely new deployment
   - Make sure all settings are correct before deploying

4. **Check the browser console**:
   - Look for the exact error message
   - The error might give you more clues

5. **Test with a simple script**:
   - Create a minimal script that just returns "Hello World"
   - Deploy it and test if it works
   - This will help isolate the issue

## Need Help?

If you're still having issues:
1. Check the Apps Script execution log for specific error messages
2. Verify all deployment settings are correct
3. Make sure you're using the latest deployment URL
4. Try creating a fresh deployment from scratch

