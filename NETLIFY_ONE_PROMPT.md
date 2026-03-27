Paste this into Netlify AI assistant after connecting the repository:

Set up this project for production deployment.

1) Detect and use netlify.toml config in repo root.
2) Create environment variables from .env.example:
   - GOOGLE_PLACES_API_KEY
   - GOOGLE_PLACE_ID
   - REVIEWS_LIMIT=6
   - BOOKING_WEBHOOK_URL
   - BOOKING_WEBHOOK_TOKEN
3) Ensure Functions are enabled from netlify/functions.
4) Verify these endpoints return 200 after deploy:
   - /api/reviews
   - /api/booking (POST)
5) Keep publish directory as repository root.
6) Enable branch deploy previews for pull requests.
7) Add deploy status checks so failed functions block production promote.

When done, output a short checklist of what was configured and any missing secrets.
