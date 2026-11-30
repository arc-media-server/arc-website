# Arc Media Server website

The static project pages live at the repository root. The Starlight user guide at `/docs/`
and developer documentation at `/api/` are built from `docs-src/`. Each has its own sidebar
and search index.

## Build and preview

```sh
npm ci --prefix docs-src
npm run build --prefix docs-src
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs-src/site
```

Use Node.js 24 and open `http://127.0.0.1:8080/`. The build imports the OpenAPI spec and client
integration guide from the server’s `main` branch. To preview server changes locally, set
`ARC_SERVER_DOCS_DIR` to the absolute path to that checkout’s `docs/` directory.
For a live Starlight preview, run `npm run dev --prefix docs-src` for the user guide or
`npm run dev:api --prefix docs-src` for the API docs.

## Publish

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** before merging the
first docs change. Keep the custom domain set to `arcmediaserver.org`. The **Publish website**
workflow builds and deploys the complete site from `main`. If the settings change after the
merge, run **Publish website** manually on `main`.

## Assets and privacy

The site uses Arc branding from the server repository and screenshots from the server
and client repositories. These product captures contain TMDB artwork. Inter is bundled under the SIL Open Font License.

The privacy page covers the website. App-store submissions require the applicable app
privacy disclosures.
