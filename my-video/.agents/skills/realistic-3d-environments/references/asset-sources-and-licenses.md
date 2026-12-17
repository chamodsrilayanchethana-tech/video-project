# Asset sources and license handling

## Poly Haven

- Website: https://polyhaven.com/
- Public API: https://api.polyhaven.com/
- Asset pages and API asset IDs must be stored in the asset manifest.
- Assets are CC0. The live API is free to use without an API key, but API clients must send a unique User-Agent and visibly credit “Powered by Poly Haven”.
- API endpoints used by the downloader: `GET /assets`, `GET /info/{id}`, and `GET /files/{id}`.
- Do not bulk-download the entire library. Download only selected assets needed by a specific project/shot.

## ambientCG

- Website: https://ambientcg.com/
- Materials are published under CC0; verify the individual asset page and record the asset ID and download URL.
- Use the appropriate resolution and map set; avoid unnecessarily large source files in the runtime bundle.

## Asset acceptance rules

For every downloaded item, store:
- stable source asset ID and display name
- creator/author where supplied
- canonical source page URL
- license identifier and a snapshot/date of verification
- downloaded files, resolution, and checksum
- intended use / scene tags

Reject:
- unclear or missing licenses
- assets that require a paid account or violate source terms
- watermarked previews used as production textures
- model files with missing dependencies
- duplicate assets that add no visible value

## Attribution

CC0 asset licenses do not generally require attribution, but source API terms can impose separate requirements. If the project uses the Poly Haven live API, include “Powered by Poly Haven” in the project's credits/about documentation and any relevant UI. The project must not claim authorship of downloaded assets.
