# Codebase Analysis & Integration Plan

Based on the scan of your repository, here is the comprehensive analysis of your frontend and backend architecture and how they should be connected.

## 1. Current Architecture
- **Backend (`starter/`)**: A Node.js and Express.js RESTful API using MongoDB (Mongoose) as the database. It handles routes for tours (`/api/v1/tours`) and users (`/api/v1/users`). Authentication is fully implemented using JWT (JSON Web Tokens) with login, signup, and route protection middleware (`authController.js`).
- **Frontend (`Frontend/`)**: A React 19 application built with Vite. It uses `react-router-dom` for navigation (configured in `App.jsx`). It currently consists of static components (Hero, About, Gallery, etc.) and pages (Home, TreksPage, TrekDetailPage).
- **Current Interaction**: The frontend and backend are completely disconnected. The frontend renders static/dummy data and makes no API calls. The backend does not have CORS configured, nor is the frontend configured to proxy requests, meaning they currently cannot communicate.

## 2. Files to Create
Create the following files in the `Frontend/` directory to facilitate integration:

- **`Frontend/src/services/api.js`**
  - **Purpose**: A centralized Axios instance configured with a base URL and interceptors. This will automatically attach the JWT token to the `Authorization` header for all outgoing requests.
- **`Frontend/src/context/AuthContext.jsx`**
  - **Purpose**: To manage global authentication state (current user, JWT token, login, logout, and signup functions) and provide it to the rest of the application.
- **`Frontend/src/hooks/useAuth.js`** (Optional but recommended)
  - **Purpose**: A custom hook to easily consume the `AuthContext` across different components.
- **`Frontend/src/components/Login.jsx`** & **`Frontend/src/components/Signup.jsx`**
  - **Purpose**: UI components containing forms to collect user credentials and trigger the authentication flow.

## 3. Existing Files to Modify
Modify these existing files to connect the applications:

- **`starter/app.js`**
  - **Change**: Import and apply `cors` middleware (`app.use(cors())`).
  - **Why**: To allow the frontend (running on a different port) to make cross-origin HTTP requests to the backend without being blocked by the browser.
- **`Frontend/vite.config.js`**
  - **Change**: Add a proxy configuration under the `server` options.
  - **Why**: To route requests starting with `/api` to the backend (e.g., `http://localhost:3000`). This avoids CORS issues during development and simplifies API calls.
- **`Frontend/src/App.jsx`** (or `main.jsx`)
  - **Change**: Wrap the application routes with the `<AuthProvider>` and add `<Route>` definitions for the new Login and Signup components.
  - **Why**: To make authentication state available globally and make the auth pages accessible.
- **`Frontend/src/components/TreksPage.jsx`** (and similar data components)
  - **Change**: Replace static data imports with `useEffect` and `useState` hooks that fetch data from `/api/v1/tours` using Axios.
  - **Why**: To display real, dynamic data from the database.

## 4. Configuration Changes
- **Backend CORS**: Configure CORS in `app.js` to accept requests from the frontend origin (or all origins during development).
- **Vite Proxy**: In `vite.config.js`, add:
  ```javascript
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Assuming backend runs on 3000
        changeOrigin: true,
      }
    }
  }
  ```
- **Environment Variables**: No immediate changes needed for development since the proxy handles the URL, but for production, you would add a `VITE_API_URL` to the frontend `.env` file and configure `starter/config.env` with production DB/JWT details.

## 5. Dependencies
- **Backend**: You need to install one new dependency.
  - `cors`: Run `npm install cors` in the `starter/` directory.
- **Frontend**: No new dependencies are strictly required. You already have `axios` and `react-router-dom` in your `package.json`.

## 6. Integration Flow
Here is how the applications will communicate:

1. **Authentication**: 
   - The user submits their email/password on the frontend (`Login.jsx`).
   - The frontend (`AuthContext`) uses `api.js` (Axios) to send a `POST` request to `/api/v1/users/login`.
   - The backend (`authController.login`) verifies credentials and returns a JWT token.
   - The frontend stores the token (e.g., in `localStorage`) and updates its state to reflect that the user is logged in.
2. **Protected Requests**:
   - For any subsequent request requiring authentication (e.g., booking a tour), the Axios interceptor in `api.js` automatically reads the token from `localStorage` and adds `Authorization: Bearer <token>` to the request headers.
   - The backend's `protect` middleware intercepts the request, verifies the JWT, and allows access.
3. **Data Fetching**:
   - When a user visits the `TreksPage`, a `useEffect` hook triggers an Axios `GET` request to `/api/v1/tours`.
   - The Vite proxy intercepts this request and forwards it to the backend.
   - The backend queries MongoDB and returns a JSON array of tours.
   - The frontend updates its local state and re-renders the UI with the live data.

## 7. Implementation Order
Follow this step-by-step order to smoothly integrate the codebase:

1. **Backend Preparation**:
   - `cd starter` -> `npm install cors`.
   - Update `starter/app.js` to require and use `cors()`.
   - Ensure the backend is running successfully connected to the database.
2. **Frontend Configuration**:
   - Update `Frontend/vite.config.js` to include the proxy to the backend port.
3. **API Setup**:
   - Create `Frontend/src/services/api.js` and configure the base Axios instance and token interceptors.
4. **Auth State Management**:
   - Create `Frontend/src/context/AuthContext.jsx` to handle the logic for login, signup, and logout.
   - Wrap your app in `App.jsx` or `main.jsx` with the `AuthProvider`.
5. **Auth UI Implementation**:
   - Create the Login and Signup components.
   - Add routes for them in `App.jsx`.
   - Connect their forms to the `AuthContext` functions.
6. **Data Integration**:
   - Go component by component (e.g., `TreksPage`, `TrekDetailPage`) and replace static data arrays with Axios calls to the backend.
