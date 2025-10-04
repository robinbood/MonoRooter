# Monorooter - Image Sharing Platform

Monorooter is a fun and interactive platform designed for uploading, categorizing, and downloading images. Whether you're a photography enthusiast, designer, or just love sharing visual content, Monorooter allows you to save pictures in organized categories and lets fellow users download and enjoy them.

## Features

- **Image Upload and Categorization**: Easily upload images and assign them to different categories (e.g., Nature, Sports, Art, Memes) for better organization.
- **User-Friendly Interface**: Built with React for a smooth, responsive experience across devices.
- **Download Functionality**: Users can browse categories and download images directly from the platform.
- **Fun and Engaging**: A platform focused on creativity and sharing, making image discovery enjoyable.
- **Backend Support**: Utilizes Drizzle ORM for database management and user handling.
- **Fast Development**: Powered by Bun for rapid prototyping and deployment.

## Getting Started

### Prerequisites

- Node.js (or Bun) installed on your machine
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/robinbood/MonoRooter.git
   cd Monorooter
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Set up the database (if using Drizzle):
   - Ensure your database is configured in `src/drizzle.config.ts`
   - Run migrations if necessary.

4. Start the development server:

   ```bash
   bun run dev
   ```

5. Open your browser and navigate to `http://localhost:3000` (or the port specified).

### Usage

- **Uploading Images**: Log in (if user authentication is enabled), select a category, and upload your images.
- **Browsing Categories**: Navigate through different image categories on the platform.
- **Downloading Images**: Click on an image to view details and download it to your device.

## Project Structure

- `src/App.tsx`: Main React application component.
- `src/index.html`: HTML entry point.
- `src/index.css`: Styling for the app.
- `src/SCHEMA/users.ts`: Database schema for users.
- `src/drizzle.config.ts`: Drizzle ORM configuration.

## Contributing

Feel free to fork this repository and submit pull requests. Contributions for new features, bug fixes, or UI improvements are welcome!

## License

This project is licensed under the MIT License.
