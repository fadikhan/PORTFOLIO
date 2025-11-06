# Email Setup Guide

This portfolio uses [Resend](https://resend.com) for sending contact form emails. Follow these steps to set it up:

## 1. Install Resend Package

```bash
npm install resend
```

## 2. Get Your Resend API Key

1. Go to [resend.com](https://resend.com) and sign up for a free account
2. Navigate to API Keys in your dashboard
3. Create a new API key
4. Copy the API key

## 3. Configure Environment Variables

Add these to your `.env.local` file:

```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=your-email@example.com
```

- `RESEND_API_KEY`: Your Resend API key
- `CONTACT_EMAIL`: The email address where you want to receive contact form submissions

## 4. Update the "From" Email (Optional)

By default, the API uses `onboarding@resend.dev` as the sender. To use your own domain:

1. Add and verify your domain in Resend dashboard
2. Update the `from` field in `app/api/contact/route.ts`:

```typescript
from: 'Portfolio Contact <contact@yourdomain.com>',
```

## 5. Test the Contact Form

1. Start your development server: `npm run dev`
2. Navigate to the contact section on your homepage
3. Fill out and submit the form
4. Check your email inbox for the message

## How It Works

When a user submits the contact form:

1. The form data is validated on the client side
2. The data is saved to your Supabase database (contacts table)
3. An email is sent to your configured email address via Resend API
4. The user sees a success message

## Troubleshooting

**Email not sending?**
- Check that your `RESEND_API_KEY` is correct in `.env.local`
- Verify the API key has the correct permissions
- Check the browser console and server logs for errors

**Using a different email service?**
You can replace Resend with any email service (SendGrid, Mailgun, etc.) by modifying the `app/api/contact/route.ts` file.

## Free Tier Limits

Resend's free tier includes:
- 100 emails per day
- 3,000 emails per month
- Perfect for portfolio contact forms

For higher volumes, check Resend's pricing page.
