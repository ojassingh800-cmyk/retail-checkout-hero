import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { amount, orderId } = await req.json();
    
    const environment = Deno.env.get('CASHFREE_ENV') || 'sandbox'; // Default to sandbox

    // Pick credentials based on environment (supports env-specific keys)
    const appId = environment === 'production'
      ? Deno.env.get('CASHFREE_APP_ID')
      : (Deno.env.get('CASHFREE_APP_ID_SANDBOX') || Deno.env.get('CASHFREE_APP_ID'));

    const apiKey = environment === 'production'
      ? Deno.env.get('CASHFREE_API_KEY')
      : (Deno.env.get('CASHFREE_API_KEY_SANDBOX') || Deno.env.get('CASHFREE_API_KEY'));

    if (!appId || !apiKey) {
      console.error('Cashfree credentials not found');
      return new Response(
        JSON.stringify({ error: 'Payment gateway not configured' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Use correct API URL based on environment
    const apiUrl = environment === 'production' 
      ? 'https://api.cashfree.com/pg/orders'
      : 'https://sandbox.cashfree.com/pg/orders';

    // Create order with Cashfree
    const orderData = {
      order_id: orderId,
      order_amount: amount,
      order_currency: "INR",
      customer_details: {
        customer_id: `customer_${Date.now()}`,
        customer_phone: "9999999999",
        customer_email: "customer@example.com"
      },
      order_meta: {
        return_url: `${req.headers.get('origin')}/`,
        notify_url: `${Deno.env.get('SUPABASE_URL')}/functions/v1/cashfree-webhook`
      }
    };

    console.log('Creating Cashfree order:', orderData);
    console.log('Using environment:', environment);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-client-id': appId,
        'x-client-secret': apiKey,
        'x-api-version': '2023-08-01'
      },
      body: JSON.stringify(orderData)
    });

    const responseData = await response.json();
    console.log('Cashfree response:', responseData);

    if (!response.ok) {
      console.error('Cashfree API error:', responseData);
      return new Response(
        JSON.stringify({ error: responseData.message || 'Failed to create payment order' }),
        { 
          status: response.status, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Build hosted checkout URL for redirect (like before)
    const paymentUrl = environment === 'production'
      ? `https://payments.cashfree.com/order/#/${responseData.payment_session_id}`
      : `https://sandbox.cashfree.com/pg/view/pay/${responseData.payment_session_id}`;

    return new Response(
      JSON.stringify({
        paymentSessionId: responseData.payment_session_id,
        orderId: responseData.order_id,
        environment: environment,
        paymentUrl
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in create-cashfree-order function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
