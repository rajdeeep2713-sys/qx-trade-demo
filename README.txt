# QX Trade Demo — deployment guide

This is an independent simulator, not Quotex and not affiliated with Quotex. All balances, trades, deposits and withdrawals are fictional demo records. It does not process payments or real trades.

## Publish on Netlify
1. Open https://app.netlify.com/ and choose **Add new project** → **Deploy manually**.
2. Netlify's drag-and-drop deploy is for static files and will not install the serverless function. For this complete project, create a new GitHub repository and upload the contents of this folder, then in Netlify choose **Add new project** → **Import an existing project** and connect that repository.
3. Build command: `npm install`
4. Publish directory: `public`
5. Deploy the site.
6. In Netlify: **Site configuration** → **Environment variables** → add `ADMIN_PASSWORD` with a strong, unique password. Trigger a new deploy after adding it.
7. Open `/admin.html` on your site. Username is `admin`; use the password set in `ADMIN_PASSWORD`.

The server-side function stores the shared demo state in Netlify Blobs. The first deployment may take a moment to initialize. Netlify account features and usage limits apply.

## Important
Do not use this demo to mislead people into thinking fictional balances or payment records are real. Do not collect deposits, bank details, or payment credentials.
