# A-Plus contact setup

## Enable form delivery

1. Set DATABASE_URL in the server environment or in the project's ignored .env.local file.
2. Run lib/db/contact-submissions.sql against that PostgreSQL database before deploying. The migration works with a new database or the original contact_submissions table. Existing rows are retained.
3. Set the applicable public details below. Rebuild and restart after changing public settings.
4. Test the callback and enquiry forms with your own contact details. Check that the returned reference matches the saved row.

Without database access the form cannot save enquiries. A failed request leaves the entries on screen. Do not publish database credentials or put them in a NEXT_PUBLIC variable.

## Public settings

Leave unknown values unset. Direct contact links appear when configured. Use international format with the country code for WhatsApp.

```dotenv
NEXT_PUBLIC_SHOP_PHONE=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SHOP_EMAIL=
NEXT_PUBLIC_SHOP_ADDRESS=
NEXT_PUBLIC_SHOP_MAP_URL=
NEXT_PUBLIC_SHOP_LANDMARK=
NEXT_PUBLIC_SHOP_PARKING=
```

The full address supplies the Google Maps embed and default directions. An HTTPS map link can override the directions destination. Hours and the Asia/Kolkata time zone are in lib/shop-config.ts. The opening indicator follows regular hours and cannot detect special arrangements.

## Optional shop notifications

Set these server-only settings to enable Resend notifications. Use a verified sender address and comma-separated shop inboxes.

```dotenv
RESEND_API_KEY=
ENQUIRY_FROM=
ENQUIRY_TO=first@example.com,second@example.com
```

Resend delivers the customer name, reply preference, contact details, device, callback time, message and reference to the configured inboxes. Only use inboxes authorized to handle customer data. Verify the sending domain in Resend before testing both recipients. Set the same server-only variables in your hosting environment and restart locally after editing .env.local. Alerts are best effort. If delivery fails the enquiry is still saved and a warning is logged. Check new enquiries in the database even when notifications are enabled.

## Reviewing enquiries

Only authorised shop staff should access contact records. AP-000124 corresponds to id 124. Status values are new, contacted and resolved. Use a trusted database client to review a request.

```sql
SELECT id, created_at, source, topic, preferred_method, callback_time,
       name, phone, email, device_model, message, status
FROM contact_submissions
WHERE id = 124;
```

The form limits submissions to five saved requests per reply number or email address in ten minutes. A retry with an unchanged request ID returns the existing reference without a second notification.

