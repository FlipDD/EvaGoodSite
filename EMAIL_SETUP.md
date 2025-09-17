# Email Configuration Setup

## Environment Variables

Create a `.env.local` file in the root directory with the following email configuration:

```env
# Email Configuration for flipddr@gmail.com
EMAIL_USER=flipddr@gmail.com
EMAIL_PASS=your-gmail-app-password-here
BUSINESS_EMAIL=flipddr@gmail.com
```

**Note**: All order emails will be sent to flipddr@gmail.com as requested.

## Gmail Setup (Recommended for testing)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
   - Use this password as `EMAIL_PASS`

## Alternative Email Services

### SendGrid
```env
EMAIL_USER=apikey
EMAIL_PASS=your-sendgrid-api-key
```

### Mailgun
```env
EMAIL_USER=postmaster@your-domain.mailgun.org
EMAIL_PASS=your-mailgun-api-key
```

### SMTP Configuration
```env
EMAIL_HOST=smtp.your-provider.com
EMAIL_PORT=587
EMAIL_USER=your-email@domain.com
EMAIL_PASS=your-password
```

## Email Features

### Customer Email
- Professional order confirmation template
- Complete order details
- Customer and shipping information
- Order tracking information

### Business Email
- Copy of every order sent to business email
- Same detailed information as customer email
- Easy order management

## Email Template Features

- **Responsive Design**: Looks great on all devices
- **Professional Styling**: Branded with your company colors
- **Complete Order Info**: All product details and pricing
- **Shipping Details**: Full address and tracking info
- **Order Tracking**: Unique order ID for reference
- **Contact Information**: Easy way to reach support

## Testing

1. Add items to cart in the shop
2. Proceed to checkout
3. Fill in customer and shipping information
4. Complete payment
5. Check both customer and business email inboxes

## Production Considerations

- Use a professional email service (SendGrid, Mailgun, etc.)
- Set up proper SPF, DKIM, and DMARC records
- Monitor email delivery rates
- Add email templates for different order statuses
- Implement email queuing for high volume
