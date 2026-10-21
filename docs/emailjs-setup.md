# EmailJS contact form setup

The homepage contact form and `/contact` use the same EmailJS REST integration.
No private key, npm package, or Vercel server function is required.

## 1. Connect your email service

In the EmailJS dashboard, open **Email Services**, add your email provider,
connect the account, and copy its **Service ID** (`service_...`). Send the
service's test email to confirm the connection works.

## 2. Create an email template

Open **Email Templates**, create a template, and copy its **Template ID**
(`template_...`). Configure:

- **To Email:** your actual receiving email address, entered as a fixed value.
- **From Name:** `OneERP website — {{from_name}}`.
- **From Email:** use the connected service's default email address.
- **Reply To:** `{{reply_to}}` so replies reach the person who submitted the form.
- **Subject:** `OneERP enquiry: {{subject}}`.

### Recommended HTML notification template

Use [emailjs-enquiry-template.html](./emailjs-enquiry-template.html) for a styled
notification showing the client's actual message, contact details, enquiry
type, solution, and a Reply to client button.

1. Open `template_oneerp` in EmailJS, then open its HTML/code editor for the
   template content.
2. Replace the existing Auto-Reply content with the full HTML file and save.
3. Set **To Email** to `hanisarienawork@gmail.com` as a fixed address.
4. Set **Reply To** to `{{reply_to}}`, **From Email** to the service's default,
   and **Subject** to `New OneERP enquiry: {{subject}}`.
5. Submit a test through the live form and confirm the actual message and
   sender details appear. Template-only changes do not require a Vercel deployment.

This template is an internal enquiry notification. A separate acknowledgement
to the client would need its own auto-reply template.

Plain-text alternative:

```text
Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}
Phone: {{phone}}
Enquiry type: {{enquiry_type}}
Solution: {{solution}}

Message:
{{message}}
```

The homepage does not collect company, phone, or solution, so those fields can
be blank or unspecified. Use double braces to keep visitor input escaped.
Do not use a visitor-controlled variable for To Email.

## 3. Add Vercel environment variables

Open your Vercel project, then **Settings → Environment Variables**. Add these
as public Config values for Production (and Preview/Development if needed):

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_your_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_your_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Copy the public key from **EmailJS → Account → API Keys**. The private key
is not used by this integration. Never put a private key in a NEXT_PUBLIC_
variable: these values are embedded in browser JavaScript.

Deploy the updated source and create a new deployment after saving variables.
Changing variables does not update an existing deployment.

## 4. Local development

Copy `.env.example` to `.env.local`, fill in your three actual values, and
restart the development server. `.env.local` is ignored by Git.

## 5. Allow domains and verify delivery

If your EmailJS account uses a domain allowlist, allow the production origin
(`https://oneerp-three.vercel.app`), any custom domain, and the origins used
for previews or local development (normally `http://localhost:3001`).

After deployment, submit a uniquely identifiable enquiry from the homepage
and from `/contact`. Confirm the success message, the matching EmailJS
Email History entry, and receipt in your inbox (check spam as well). Click
Reply and confirm it addresses the visitor's email. Also verify all supplied
fields appear in the received email.

If delivery fails, check EmailJS Email History for account quota, template,
service authorization, or domain restrictions. The form preserves visitor
input on errors and offers the team's direct email address.

References:
- https://www.emailjs.com/docs/rest-api/send/
- https://www.emailjs.com/docs/user-guide/dynamic-variables-templates/
- https://vercel.com/docs/environment-variables
