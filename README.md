# Forme storefront

A responsive React + Vite storefront for the SECE e-commerce API.

## Run locally

1. Install dependencies with `npm install`.
2. Set `VITE_API_BASE_URL` in `.env` to the backend origin. The current default is:

   ```env
   VITE_API_BASE_URL=https://backend-sece-ecom-vybp.onrender.com
   ```

3. Start the frontend with `npm run dev`.

The API origin is read from Vite's `VITE_API_BASE_URL` environment variable. Restart the dev server after changing `.env`.

## API behavior

- Registration uses `POST /api/register` with `username`, `email`, `password`, and `role` (`buyer` or `seller`). Admin accounts cannot be registered through the frontend.
- Login uses `POST /api/login`; the returned JWT is stored in browser local storage and sent as a Bearer token on protected API calls.
- The product catalog and product details require login, matching the backend's authentication middleware.
- Listing uses `GET /products?maxlimit=100`; title search is performed in the browser because the API does not expose a search endpoint.
- Seller dashboards filter the returned catalog by the JWT subject. The backend remains authoritative for seller ownership on create, update, and delete.
- Admins can manage any product. Sellers can create and manage their own products.
- Product writes use the backend's existing `title`, numeric `price`, and `image` fields. The API does not expose cart, checkout, or order endpoints, so those actions are not simulated.

## Validation

```bash
npm run lint
npm run build
```
