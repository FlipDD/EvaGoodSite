# Payment Setup Instructions

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Payment Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id_here

# For production, you would also need:
# STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
# PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here
```

## Payment Methods Integrated

### 1. Credit/Debit Card (Stripe)
- Uses Stripe for secure card processing
- Supports all major credit and debit cards
- PCI compliant payment handling

### 2. PayPal
- Integrated PayPal Express Checkout
- Supports PayPal accounts and guest checkout
- Automatic currency conversion

### 3. MBWay (Portugal)
- Portuguese mobile payment solution
- Phone number verification
- Real-time payment confirmation

## Setup Steps

1. **Stripe Setup:**
   - Create account at https://stripe.com
   - Get your publishable key from the dashboard
   - Add it to your `.env.local` file

2. **PayPal Setup:**
   - Create account at https://developer.paypal.com
   - Create a new app to get client ID
   - Add it to your `.env.local` file

3. **MBWay Integration:**
   - Contact MBWay for API access
   - Implement their API endpoints
   - Add phone number validation

## Current Implementation

The current implementation includes:
- ✅ Payment modal with all three methods
- ✅ Cart functionality with quantity management
- ✅ Order summary and total calculation
- ✅ Mock payment processing (for demo)
- ✅ Success/error handling
- ✅ Responsive design

## Production Considerations

For production deployment:
1. Replace mock API endpoints with real payment processing
2. Add proper error handling and logging
3. Implement webhook handling for payment confirmations
4. Add order management and email notifications
5. Implement proper security measures
6. Add payment method validation





