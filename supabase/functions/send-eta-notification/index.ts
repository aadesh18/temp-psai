import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface NotificationData {
  recipientId: string;
  channel: string;
  message: string;
  subject: string;
  phone?: string;
  email?: string;
  urgency: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const notificationData: NotificationData = await req.json();
    const results = [];

    switch (notificationData.channel) {
      case 'sms':
        if (notificationData.phone) {
          const smsResult = await sendSMS(notificationData.phone, notificationData.message);
          results.push({ channel: 'sms', success: smsResult.success, messageId: smsResult.messageId });
        }
        break;
        
      case 'email':
        if (notificationData.email) {
          const emailResult = await sendEmail(
            notificationData.email, 
            notificationData.subject, 
            notificationData.message
          );
          results.push({ channel: 'email', success: emailResult.success, messageId: emailResult.messageId });
        }
        break;
        
      case 'push':
        const pushResult = await sendPushNotification(
          notificationData.recipientId, 
          notificationData.subject, 
          notificationData.message
        );
        results.push({ channel: 'push', success: pushResult.success, messageId: pushResult.messageId });
        break;
        
      case 'phone':
        if (notificationData.phone && notificationData.urgency === 'high') {
          const phoneResult = await makePhoneCall(notificationData.phone, notificationData.message);
          results.push({ channel: 'phone', success: phoneResult.success, callId: phoneResult.callId });
        }
        break;
        
      default:
        throw new Error(`Unsupported notification channel: ${notificationData.channel}`);
    }

    return new Response(
      JSON.stringify({ results }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error sending notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

// SMS sending function
async function sendSMS(phone: string, message: string) {
  try {
    // Mock SMS implementation - replace with actual SMS service like Twilio
    console.log(`Sending SMS to ${phone}: ${message}`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
      success: true,
      messageId: `sms_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  } catch (error) {
    console.error('SMS sending failed:', error);
    return { success: false, error: error.message };
  }
}

// Email sending function
async function sendEmail(email: string, subject: string, message: string) {
  try {
    // Mock email implementation - replace with actual email service like Resend
    console.log(`Sending email to ${email}: ${subject} - ${message}`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 150));
    
    return {
      success: true,
      messageId: `email_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
}

// Push notification function
async function sendPushNotification(userId: string, title: string, message: string) {
  try {
    // Mock push notification implementation
    console.log(`Sending push notification to ${userId}: ${title} - ${message}`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 50));
    
    return {
      success: true,
      messageId: `push_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  } catch (error) {
    console.error('Push notification failed:', error);
    return { success: false, error: error.message };
  }
}

// Phone call function
async function makePhoneCall(phone: string, message: string) {
  try {
    // Mock phone call implementation - replace with actual voice service like Twilio Voice
    console.log(`Making phone call to ${phone}: ${message}`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      success: true,
      callId: `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  } catch (error) {
    console.error('Phone call failed:', error);
    return { success: false, error: error.message };
  }
}

serve(handler);