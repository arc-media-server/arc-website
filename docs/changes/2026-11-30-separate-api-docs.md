# Give the user guide and API docs separate entry points

The website now links to **Docs** at `/docs/` and **API docs** at `/api/`. Installation,
watching, sharing and administration remain in the user guide. The developer overview, client
integration guide and generated OpenAPI reference live under `/api/`, with their own navigation
and search index. The two sidebars link to each other.

GitHub Pages still deploys one site. The build stages static redirects for the old developer
overview, client guide and endpoint pages. Redirects carry through the original query and
fragment when JavaScript is available. The API source is still pulled from the server's
`main` branch.

Built with the server's `main` reference files and checked links on all 494 routable pages.
Verified redirects for all 233 previous developer URLs, and used Chromium to check both search
indexes, an endpoint bookmark, and navigation at 390, 921 and 1440 pixels.
