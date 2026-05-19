# YelpCamp

YelpCamp is a full-stack web application that allows users to create and review campgrounds. Users can view campgrounds, see their locations on a map, add their own campgrounds with images, and leave reviews or ratings for others.

This project incorporates modern web development technologies and practices, including database integration, authentication, authorization, map integration, and image uploading.

## Features

*   **User Authentication & Authorization**: Secure login and registration using Passport.js. Users can only edit or delete the campgrounds and reviews they have created.
*   **Campground Management**: Users can create, read, update, and delete (CRUD) campgrounds.
*   **Image Uploads**: Users can upload multiple images for a campground. Images are securely stored using Cloudinary.
*   **Interactive Maps**: Integrated MapTiler for displaying the location of each campground on a map on the show page, and a cluster map on the main index page.
*   **Reviews & Ratings**: Users can leave text reviews and a 1-5 star rating for campgrounds.
*   **Responsive Design**: A responsive user interface built using Bootstrap to ensure it looks great on all devices.
*   **Security**: Implementations to prevent common vulnerabilities, including MongoDB injection prevention (express-mongo-sanitize) and setting HTTP headers for security (Helmet). Content Security Policy is configured.

## Built With

### Frontend
*   [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) / [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS)
*   [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
*   [Bootstrap 5](https://getbootstrap.com/) - CSS Framework
*   [EJS](https://ejs.co/) - Embedded JavaScript templating
*   [MapTiler](https://www.maptiler.com/) - Interactive maps

### Backend
*   [Node.js](https://nodejs.org/en/) - JavaScript runtime environment
*   [Express.js](https://expressjs.com/) - Node.js web application framework
*   [MongoDB](https://www.mongodb.com/) - NoSQL database
*   [Mongoose](https://mongoosejs.com/) - MongoDB object modeling tool

### Key Dependencies
*   **Passport.js**: For handling user authentication.
*   **Cloudinary**: For cloud image storage and management.
*   **Multer**: Middleware for handling `multipart/form-data` (file uploads).
*   **Joi**: For server-side data validation.
*   **Helmet**: For securing Express apps by setting various HTTP headers.
*   **Connect-Flash**: For flash messages (success/error notifications).

## Getting Started

To get a local copy up and running, follow these steps.

### Prerequisites

You will need to have the following installed and set up:
*   [Node.js](https://nodejs.org/) (v14 or higher recommended)
*   [MongoDB](https://www.mongodb.com/try/download/community) (Local instance or MongoDB Atlas cluster)
*   A [Cloudinary](https://cloudinary.com/) account
*   A [MapTiler](https://www.maptiler.com/) account for map API keys

### Installation

1.  **Clone the repository** (if applicable, or simply navigate to your project directory):
    ```bash
    git clone https://github.com/yourusername/YelpCamp.git
    cd YelpCamp
    ```

2.  **Install NPM packages**
    ```bash
    npm install
    ```

3.  **Set up environment variables**
    Create a `.env` file in the root directory and add the following keys. You will need to obtain these from your respective accounts (MongoDB, Cloudinary, MapTiler).
    
    ```env
    DB_URL=your_mongodb_connection_string
    SESSION_SECRET=a_strong_secret_for_sessions
    MONGO_STORE_SECRET=a_strong_secret_for_mongo_store
    
    CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
    CLOUDINARY_KEY=your_cloudinary_api_key
    CLOUDINARY_SECRET=your_cloudinary_api_secret
    
    MAPTILER_API_KEY=your_maptiler_api_key
    ```

4.  **Seed the Database (Optional)**
    If you want to start with some sample data, you can run the seed file. *Note: You may need to ensure your Cloudinary URL and MapTiler keys are properly configured in the app for seed data to render perfectly.*
    ```bash
    node seeds/index.js
    ```

5.  **Run the application**
    ```bash
    npm start
    # OR for development with nodemon:
    # nodemon app.js
    ```

6.  **Open your browser**
    Navigate to `http://localhost:3000` to view the application.

## Project Structure

*   `app.js` - The main entry point of the application.
*   `models/` - Mongoose models (Campground, Review, User).
*   `routes/` - Express routing for the different resource endpoints.
*   `controllers/` - Logic for handling requests for each route.
*   `views/` - EJS templates for the frontend UI.
*   `public/` - Static assets (custom CSS, client-side JavaScript).
*   `middleware.js` - Custom middleware functions (e.g., authentication checks, authorization).
*   `utils/` - Utility classes/functions (e.g., error handling wrapper).
*   `schemas.js` - Joi validation schemas.
*   `cloudinary/` - Cloudinary configuration.
*   `seeds/` - Scripts for seeding the database with initial data.
