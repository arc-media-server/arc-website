# Arc invite launcher

This is the static fallback for Android App Links at `app.arcmediaserver.org/invite`.
The portion after `#` is a percent-encoded HTTPS invite on the owner's Arc server.
Browsers omit fragments from HTTP requests. The launcher reads the fragment in the
browser, clears it from the launcher address bar, and displays the destination
before the user continues. Account setup happens on the destination server.

Deploy from this directory as a separate Cloudflare Worker with static assets.
Connect the production job to the checked-in Wrangler configuration. It maps
`app.arcmediaserver.org` as a custom domain. The project uses no database, environment
secrets, server script or analytics code. Confirm the hostname is available in the
Arc zone before deployment. Keep association JSON available at
`https://app.arcmediaserver.org/.well-known/assetlinks.json` with status 200,
content type `application/json` and no redirects.

The SHA-256 fingerprint in the association is the public signing certificate
from the signed Arc 0.1.187 APK on GitHub. Include the Play app signing certificate
before verifying Play builds if its fingerprint is different. Debug signing keys
are excluded. A signed build that matches the association can verify the link on Android.

Run `npm test` to check the invite URL rules. Use the public domain and a signed
Android build to verify Android's domain association after deployment.
