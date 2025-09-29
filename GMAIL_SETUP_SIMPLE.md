# Quick Gmail Setup for flipddr@gmail.com

## Step 1: Create Environment File
Create a file called `.env.local` in your project root with this content:

```env
EMAIL_USER=flipddr@gmail.com
EMAIL_PASS=your-app-password-here
BUSINESS_EMAIL=flipddr@gmail.com
```

## Step 2: Get Gmail App Password
1. Go to https://myaccount.google.com/
2. Click "Security" in the left menu
3. Enable "2-Step Verification" if not already enabled
4. Go to "App passwords" (under 2-Step Verification)
5. Select "Mail" and generate a password
6. Copy the 16-character password (like: abcd efgh ijkl mnop)
7. Paste it as `EMAIL_PASS` in your `.env.local` file

## Step 3: Test
1. Restart your development server: `npm run dev`
2. Go to the shop and place a test order
3. Check flipddr@gmail.com for the order email

## What You'll Receive
Every order will send **TWO emails**:
- **Customer confirmation** → sent to customer's email
- **Business copy** → sent to flipddr@gmail.com

Both emails contain:
- Customer information
- Shipping address  
- Order details
- Payment method
- Order ID for tracking





