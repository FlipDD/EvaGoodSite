'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  total: number;
  onPaymentSuccess: () => void;
}

export default function PaymentModal({ isOpen, onClose, cart, total, onPaymentSuccess }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'paypal' | 'mbway'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mbwayPhone, setMbwayPhone] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    postalCode: '',
    country: 'Portugal'
  });

  const sendOrderEmail = async () => {
    try {
      const orderId = `ORD-${Date.now()}`;
      const orderData = {
        customerInfo,
        shippingAddress,
        orderItems: cart,
        total,
        paymentMethod: selectedMethod,
        orderId
      };

      const response = await fetch('/api/send-order-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();
      
      if (result.success) {
        if (result.demo) {
          console.log('Order logged in demo mode - check console for details');
          alert('Order received! Check the browser console for order details (Demo mode - no email sent).');
        } else {
          console.log('Order confirmation email sent successfully');
        }
      } else {
        console.error('Failed to send order email:', result.error);
        alert('Order received but email failed. Check console for details.');
      }
    } catch (error) {
      console.error('Error sending order email:', error);
    }
  };

  const handleCardPayment = async () => {
    setIsProcessing(true);
    try {
      // For demo purposes, simulate a successful payment
      // In a real app, you would integrate with Stripe properly
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Send order confirmation email
      await sendOrderEmail();
      
      console.log('Demo card payment processed for amount:', total);
      alert('Demo payment successful! Order confirmation email sent.');
      onPaymentSuccess();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayPalPayment = (data: any, actions: any) => {
    // For demo purposes, simulate PayPal order creation
    return Promise.resolve({
      id: `demo_order_${Date.now()}`,
      status: 'CREATED'
    });
  };

  const handlePayPalApprove = async (data: any, actions: any) => {
    // For demo purposes, simulate successful PayPal payment
    const details = {
      id: `demo_payment_${Date.now()}`,
      status: 'COMPLETED'
    };
    
    console.log('Demo PayPal payment completed:', details);
    
    // Send order confirmation email
    await sendOrderEmail();
    
    alert('Demo PayPal payment successful! Order confirmation email sent.');
    onPaymentSuccess();
  };

  const handleMBWayPayment = async () => {
    if (!mbwayPhone) {
      alert('Please enter your MBWay phone number');
      return;
    }

    setIsProcessing(true);
    try {
      // Simulate MBWay payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you'd integrate with MBWay API
      console.log('MBWay payment initiated for phone:', mbwayPhone);
      
      // Send order confirmation email
      await sendOrderEmail();
      
      alert(`MBWay payment request sent to ${mbwayPhone}. Order confirmation email sent.`);
      
      // Simulate successful payment after confirmation
      setTimeout(() => {
        onPaymentSuccess();
      }, 1000);
    } catch (error) {
      console.error('MBWay payment error:', error);
      alert('MBWay payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const validateForm = () => {
    if (!customerInfo.name || !customerInfo.email) {
      alert('Please fill in all required customer information fields.');
      return false;
    }
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode) {
      alert('Please fill in all required shipping address fields.');
      return false;
    }
    if (selectedMethod === 'mbway' && !mbwayPhone) {
      alert('Please enter your MBWay phone number.');
      return false;
    }
    return true;
  };

  const handlePayment = () => {
    if (!validateForm()) return;
    
    switch (selectedMethod) {
      case 'card':
        handleCardPayment();
        break;
      case 'paypal':
        handlePayPalPayment({}, {}).then(() => {
          handlePayPalApprove({}, {});
        });
        break;
      case 'mbway':
        handleMBWayPayment();
        break;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Complete Payment</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Customer Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="+351 912 345 678"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Shipping Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={shippingAddress.street}
                  onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="123 Main Street, Apt 4B"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  value={shippingAddress.city}
                  onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Lisbon"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={shippingAddress.postalCode}
                  onChange={(e) => setShippingAddress({...shippingAddress, postalCode: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="1000-001"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Country *
                </label>
                <select
                  value={shippingAddress.country}
                  onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="Portugal">Portugal</option>
                  <option value="Spain">Spain</option>
                  <option value="France">France</option>
                  <option value="Germany">Germany</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    €{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                  <span className="text-lg font-bold text-blue-600 dark:text-blue-400">€{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Payment Method</h3>
            <div className="space-y-3">
              {/* Credit Card */}
              <label className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={selectedMethod === 'card'}
                  onChange={(e) => setSelectedMethod(e.target.value as 'card')}
                  className="mr-3"
                />
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <span className="text-gray-900 dark:text-white">Credit/Debit Card</span>
                </div>
              </label>

              {/* PayPal */}
              <label className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={selectedMethod === 'paypal'}
                  onChange={(e) => setSelectedMethod(e.target.value as 'paypal')}
                  className="mr-3"
                />
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded flex items-center justify-center">
                    <span className="text-yellow-600 dark:text-yellow-400 font-bold text-sm">PP</span>
                  </div>
                  <span className="text-gray-900 dark:text-white">PayPal</span>
                </div>
              </label>

              {/* MBWay */}
              <label className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="mbway"
                  checked={selectedMethod === 'mbway'}
                  onChange={(e) => setSelectedMethod(e.target.value as 'mbway')}
                  className="mr-3"
                />
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400 font-bold text-sm">MB</span>
                  </div>
                  <span className="text-gray-900 dark:text-white">MBWay (Portugal)</span>
                </div>
              </label>
            </div>
          </div>

          {/* MBWay Phone Input */}
          {selectedMethod === 'mbway' && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                MBWay Phone Number
              </label>
              <input
                type="tel"
                value={mbwayPhone}
                onChange={(e) => setMbwayPhone(e.target.value)}
                placeholder="+351 912 345 678"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
          )}

          {/* Payment Buttons */}
          <div className="space-y-3">
            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                isProcessing
                  ? 'bg-gray-400 cursor-not-allowed'
                  : selectedMethod === 'card'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : selectedMethod === 'paypal'
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isProcessing ? 'Processing...' : `Pay €${total.toFixed(2)} with ${
                selectedMethod === 'card' ? 'Card' : 
                selectedMethod === 'paypal' ? 'PayPal' : 
                'MBWay'
              }`}
            </button>
          </div>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                Your payment information is secure and encrypted
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
