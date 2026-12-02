# Add the browser fallback for Arc friend invites

A static launcher validates the HTTPS invite carried in the URL fragment and lets the
guest continue to their server in the browser. The fragment stays out of HTTP requests,
and the page clears it from the launcher address bar. Android's association uses the
public certificate of Arc's signed GitHub APK. The launcher has no storage or logging
code. Production domain association depends on deploying these static files.
