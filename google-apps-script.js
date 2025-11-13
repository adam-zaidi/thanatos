/**
 * Google Apps Script for Google Sheets Integration
 * 
 * Instructions:
 * 1. Open Google Sheets and create a new spreadsheet
 * 2. Name the columns in row 1: Timestamp, Name, Email, Year, Dream Meal, Paid
 * 3. Go to Extensions > Apps Script
 * 4. Replace the default code with this script
 * 5. Save the project
 * 6. Deploy > New deployment > Type: Web app
 * 7. Set "Execute as" to "Me"
 * 8. Set "Who has access" to "Anyone"
 * 9. Click "Deploy" and copy the web app URL
 * 10. Add the URL to your .env file as VITE_GOOGLE_SHEETS_URL
 */

function doPost(e) {
  try {
    // Parse the incoming JSON data
    let data;
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      // Fallback: try to get data from parameters
      data = {
        name: e.parameter.name || '',
        email: e.parameter.email || '',
        year: e.parameter.year || '',
        dreamMeal: e.parameter.dreamMeal || '',
        timestamp: e.parameter.timestamp || new Date().toISOString(),
        paid: e.parameter.paid === 'true' || false
      };
    }
    
    // Get the active spreadsheet (the one bound to this script)
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // Append the data to the sheet
    // Format: Timestamp, Name, Email, Year, Dream Meal, Paid
    sheet.appendRow([
      new Date(data.timestamp || new Date()),
      data.name || '',
      data.email || '',
      data.year || '',
      data.dreamMeal || '',
      data.paid || false
    ]);
    
    // Log success for debugging
    Logger.log('Entry saved: ' + data.name + ' - ' + data.email);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: true, 
        message: 'Entry saved successfully' 
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log error for debugging
    Logger.log('Error: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        error: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle OPTIONS requests for CORS preflight
function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.JSON);
}

// Optional: Test function to verify the script works
function test() {
  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    year: 'Senior',
    dreamMeal: 'Test meal',
    timestamp: new Date().toISOString(),
    paid: false
  };
  
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  doPost(mockEvent);
}

