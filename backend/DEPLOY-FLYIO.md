# Deploy the FastAPI backend on Fly.io

This deployment keeps the storefront on Vercel and the existing MongoDB Atlas database.
It does not migrate or delete database records.

## Prerequisites
- Fly.io account and the `flyctl` CLI.
- Access to the existing Atlas database.
- The backend environment values currently used by the production API.

## Deploy
Run these commands from this `backend` directory:

```bash
fly auth login
fly launch --no-de等
```

If the app already exists, deploy the checked-in configuration:

```bash
fly deploy --config fly.toml
```

Set secrets without putting credentials in source control:

```bash
fly secrets set MONGO_URL='your-existing-mongodb-uri' DB_NAME='Digitalquintino'
```

Also set every other environment variable required by the existing application (for example authentication, email, storage, and CORS settings). Do not copy secret values into this file or commit them.

## Stable outbound IP for Atlas
After the app is created, allocate a static egress IP in the same region as the app:

```bash
fly ips allocate-egress --app ebook-para-toda-familia-api --region gru
```

The command returns the static outbound IPv4/IPv6 addresses. Add the exact address(es) shown by Fly.io to MongoDB Atlas **Security → Network Access** as individual /32 or /128 entries. Do not use `0.0.0.0/0`.

## Verify
```bash
fly status --app ebook-para-toda-familia-api
fly logs --app ebook-para-toda-familia-api
```

Check:
- `https://YOUR-FLY-APP-DOMAIN/health`
- `https://YOUR-FLY-APP-DOMAIN/api/ebooks`

The health endpoint only confirms that the API process is alive; the ebooks endpoint must also return successfully to confirm database access.

## Switch the Vercel frontend
Only after the Fly API and Atlas connection have been verified:
1. Update the frontend's API base URL to the Fly app HTTPS domain.
2. Configure CORS on the API to include the exact storefront origin.
3. Deploy the frontend on Vercel and test login, catalog, and checkout links.

Keep the existing Vercel API deployment available until the new API is verified. Do not delete the old project or database.
