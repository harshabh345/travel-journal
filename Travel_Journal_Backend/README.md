# Travel Journal Backend

## Core Features / Modules

- **Authentication**: User registration and login functionality.
- **Journals**: Core functionality to create, view, upvote, and delete travel journals.
- **Photos**: Image management system allowing uploads and retrieval.
- **Users**: User profile management (view and update).
- **AI Integration**: AI-powered features for generating travel itineraries and recommendations.

## Current Backend Routes

### Auth (`/api/auth`)
- `POST /register`: Register a new user.
- `POST /login`: Authenticate a user and return a token.

### Journals (`/api/journals`)
- `GET /`: Retrieve all travel journals.
- `POST /`: Create a new travel journal (Requires Auth).
- `GET /:id`: Retrieve a specific journal by its ID.
- `POST /:id/upvote`: Upvote a specific journal (Requires Auth).
- `DELETE /:id`: Delete a specific journal (Requires Auth).

### Photos (`/api/photos`)
- `POST /`: Upload a photo file using GridFS.
- `GET /:id`: Retrieve/Download a photo by its ID.

### Users (`/api/users`)
- `GET /:id`: Retrieve user profile details (Requires Auth).
- `PUT /:id`: Update user profile details (Requires Auth).

### AI (`/api/ai`)
- `POST /itinerary`: Generate a detailed travel itinerary based on user input and save it (Requires Auth).
- `POST /recommendations`: Get top travel recommendations for a destination (Requires Auth).
- `GET /user-itineraries`: Retrieve all AI-generated itineraries for the authenticated user (Requires Auth).

## Separate Components

- **Gemini AI Usage**: The system leverages Google's Gemini API to generate intelligent travel itineraries and location-based recommendations.
- **File Uploads/GridFS**: Uses MongoDB GridFS for efficient storage and retrieval of large files (photos), coupled with `multer` for handling multipart/form-data.
- **Middleware**:
  - `authMiddleware`: Protects routes by verifying JWT tokens.
  - `errorHandler`: Centralized error handling mechanism.
