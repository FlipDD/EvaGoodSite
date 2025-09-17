import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface OrderItem {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    description: string;
  };
  quantity: number;
}

interface OrderData {
  customerInfo: {
    name: string;
    email: string;
    phone?: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  orderItems: OrderItem[];
  total: number;
  paymentMethod: string;
  orderId: string;
}

export async function POST(request: NextRequest) {
  try {
    const orderData: OrderData = await request.json();

    // Check if email credentials are configured
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    
    if (!emailUser || !emailPass || emailPass === 'your-app-password-here') {
      // Demo mode - just log the order details
      console.log('=== ORDER RECEIVED (DEMO MODE) ===');
      console.log('Order ID:', `ORD-${Date.now()}`);
      console.log('Customer:', orderData.customerInfo);
      console.log('Shipping Address:', orderData.shippingAddress);
      console.log('Order Items:', orderData.orderItems);
      console.log('Total:', `€${orderData.total}`);
      console.log('Payment Method:', orderData.paymentMethod);
      console.log('================================');
      
      return NextResponse.json({ 
        success: true, 
        message: 'Order logged successfully (Demo mode - no email sent)',
        demo: true,
        orderId: `ORD-${Date.now()}`
      });
    }

    // Create transporter (using Gmail as example - you can use any SMTP service)
    const transporter = nodemailer.createTransport({
      service: 'gmail', // You can use other services like SendGrid, Mailgun, etc.
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Create email template
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation - EvaGoodSite</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .item:last-child { border-bottom: none; }
          .total { font-size: 18px; font-weight: bold; color: #667eea; margin-top: 15px; }
          .shipping-info { background: #e8f4fd; padding: 15px; border-radius: 8px; margin: 15px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Order Confirmation</h1>
            <p>Thank you for your purchase!</p>
          </div>
          
          <div class="content">
            <h2>Order Details</h2>
            <div class="order-details">
              <p><strong>Order ID:</strong> ${orderData.orderId}</p>
              <p><strong>Order Date:</strong> ${new Date().toLocaleDateString()}</p>
              <p><strong>Payment Method:</strong> ${orderData.paymentMethod}</p>
            </div>

            <h3>Customer Information</h3>
            <div class="order-details">
              <p><strong>Name:</strong> ${orderData.customerInfo.name}</p>
              <p><strong>Email:</strong> ${orderData.customerInfo.email}</p>
              ${orderData.customerInfo.phone ? `<p><strong>Phone:</strong> ${orderData.customerInfo.phone}</p>` : ''}
            </div>

            <h3>Shipping Address</h3>
            <div class="shipping-info">
              <p><strong>Street:</strong> ${orderData.shippingAddress.street}</p>
              <p><strong>City:</strong> ${orderData.shippingAddress.city}</p>
              <p><strong>Postal Code:</strong> ${orderData.shippingAddress.postalCode}</p>
              <p><strong>Country:</strong> ${orderData.shippingAddress.country}</p>
            </div>

            <h3>Order Items</h3>
            <div class="order-details">
              ${orderData.orderItems.map(item => `
                <div class="item">
                  <div>
                    <strong>${item.product.name}</strong><br>
                    <small>${item.product.description}</small><br>
                    <small>Category: ${item.product.category}</small>
                  </div>
                  <div>
                    <div>Qty: ${item.quantity}</div>
                    <div>€${(item.product.price * item.quantity).toFixed(2)}</div>
                  </div>
                </div>
              `).join('')}
              <div class="total">
                <div style="display: flex; justify-content: space-between;">
                  <span>Total:</span>
                  <span>€${orderData.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div style="background: #d4edda; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <h4 style="margin: 0 0 10px 0; color: #155724;">📦 Shipping Information</h4>
              <p style="margin: 0; color: #155724;">Your order will be processed within 1-2 business days. You will receive a tracking number once your order ships.</p>
            </div>

            <div class="footer">
              <p>Thank you for choosing EvaGoodSite!</p>
              <p>If you have any questions, please contact us at hello@evagoodsite.com</p>
              <p>© 2024 EvaGoodSite. All rights reserved.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Email options for customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER || 'flipddr@gmail.com',
      to: orderData.customerInfo.email,
      subject: `Order Confirmation #${orderData.orderId} - EvaGoodSite`,
      html: emailHtml,
    };

    // Send email to customer
    await transporter.sendMail(customerMailOptions);

    // Also send a copy to flipddr@gmail.com
    const businessMailOptions = {
      from: process.env.EMAIL_USER || 'flipddr@gmail.com',
      to: 'flipddr@gmail.com',
      subject: `New Order #${orderData.orderId} - ${orderData.customerInfo.name}`,
      html: emailHtml,
    };

    await transporter.sendMail(businessMailOptions);

    return NextResponse.json({ 
      success: true, 
      message: 'Order confirmation email sent successfully' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to send order confirmation email',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
