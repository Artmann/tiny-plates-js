# Changelog

## [2.0.0](https://github.com/Artmann/tiny-plates-js/compare/v1.0.0...v2.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* The API no longer has GET /ingredients, so ingredients.list() and the ingredients command are removed.

### Features

* Add nutrition filters and similar recipes ([4767817](https://github.com/Artmann/tiny-plates-js/commit/476781703c0d58060514cc9ae5b2b33547329570))

## 1.0.0 (2026-11-13)


### Features

* **cli:** Add a tiny-plates command for the terminal ([11d5d0f](https://github.com/Artmann/tiny-plates-js/commit/11d5d0fc87c21e0a64f626e6cbb49f97eadd2a50))
* **client:** Add plain and Effect clients for the Tiny Plates API ([ae39b90](https://github.com/Artmann/tiny-plates-js/commit/ae39b9025d9da05ec11c79cfa983ef9df12adf69))
* **errors:** Read Retry-After and use the merged rate limit codes ([29bb623](https://github.com/Artmann/tiny-plates-js/commit/29bb6235c20d7b6d095cd90d9eb39e2fdf519052))
