# Reservanto OAuth Callback Server

Simple Node.js/Express server to handle OAuth callbacks from Reservanto API.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the server:**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:3000`

3. **For development (with auto-restart):**
   ```bash
   npm run dev
   ```

## Callback URL

Once running, your callback URL will be:
```
http://localhost:3000/Callback
```

**For production:** Replace `localhost:3000` with your actual domain:
```
https://yourdomain.com/Callback
```

## What Happens

### When merchant APPROVES access:
- Reservanto redirects to: `http://yourdomain.com/Callback?accepted=1&token=68123711-026d-4ae4-8f9d-405a9de544d1`
- Shows success page with the LongTimeToken
- Token can be copied to clipboard

### When merchant DENIES access:
- Reservanto redirects to: `http://yourdomain.com/Callback?accepted=0&token=`
- Shows error page indicating access was denied

## Endpoints

- `GET /` - Server info page
- `GET /Callback` - OAuth callback handler (this is what you give to Reservanto)
- `GET /health` - Health check endpoint

## Deployment

You can deploy this to:
- **Heroku**: `git push heroku main`
- **Vercel**: `vercel deploy`
- **Railway**: Connect your GitHub repo
- **DigitalOcean**: Deploy as a Node.js app
- **Your own server**: Run with PM2 or similar

## Next Steps

1. Send your callback URL to Reservanto
2. They'll give you a client ID
3. Generate the authorization link for merchants:
   ```
   https://reservanto.cz/Authorization/GetLongTimeToken?redirectUrl=YOUR_CALLBACK_URL&rights=Customer_r&rights=Event_r
   ```
4. Send that link to merchants
5. When they approve, you'll receive the LongTimeToken at your callback URL

## Notes

- The token is displayed on screen and logged to console
- Save the LongTimeToken for each merchant - you'll need it for API calls
- The token doesn't expire (hence "LongTimeToken")
