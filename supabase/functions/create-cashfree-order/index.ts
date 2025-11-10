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
    const body = await req.json().catch(() => ({}));
    const { amount, orderId, returnUrl } = body || {};

    const appId = Deno.env.get('CASHFREE_APP_ID');
    const apiKey = Deno.env.get('CASHFREE_API_KEY');
    const env = (Deno.env.get('CASHFREE_ENV') || 'sandbox').toLowerCase();
    const isSandbox = env !== 'production';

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

    const origin = req.headers.get('origin') || undefined;
    const effectiveReturnUrl = returnUrl || (origin ? `${origin}/payment-success?order_id=${orderId}` : undefined) || `${new URL(req.url).origin}/payment-success?order_id=${orderId}`;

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
        return_url: effectiveReturnUrl,
        notify_url: `${Deno.env.get('SUPABASE_URL')}/functions/v1/cashfree-webhook`
      }
    } as const;

    console.log('Creating Cashfree order:', orderData);

    const baseApi = isSandbox
      ? 'https://sandbox.cashfree.com/pg/orders'
      : 'https://api.cashfree.com/pg/orders';

    const response = await fetch(baseApi, {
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

    // Build hosted checkout URL for optional redirect (mostly for fallback)
    const paymentsHost = isSandbox
      ? 'https://payments-test.cashfree.com'
      : 'https://payments.cashfree.com';
    const paymentUrl = `${paymentsHost}/order/#/${responseData.payment_session_id}`;

    return new Response(
      JSON.stringify({
        env: isSandbox ? 'sandbox' : 'production',
        paymentSessionId: responseData.payment_session_id,
        orderId: responseData.order_id,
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
