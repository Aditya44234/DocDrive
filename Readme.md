# DocDrive

## About The Project

DocDrive is a modern, secure, and efficient web application designed specifically for storing, managing, and accessing important documents anytime, anywhere. It aims to digitize and simplify document management by providing a seamless, user-friendly interface and robust backend powered by Node.js, Express, MongoDB, and styled with TailwindCSS.

DocDrive enables users to:

- Store all kinds of documents safely with encryption
- Organize documents into folders and tags (planned)
- Access documents across devices with a responsive UI
- Register and authenticate users securely with bcrypt hashing
- Experience a clean, intuitive, and fast user experience

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ORM)
- **Authentication:** bcrypt for password hashing
- **Frontend:** EJS templating engine and TailwindCSS / Flowbite for responsive UI
- **Validation:** express-validator for backend input validation

## Features

- User registration and login with data validation and secured password hashing
- Responsive, modern UI with dark mode compatibility
- Document upload, storage, and management capabilities (expandable)
- API routes for user and document management
- Clean landing page with marketing sections highlighting benefits

## Installation & Setup

### Prerequisites

- Node.js (v14 or later)
- MongoDB database running locally or in the cloud
- npm (comes with Node.js)

### Getting Started

1. Clone the repository

git clone https://github.com/Aditya44234/DocDrive.git
cd docDrive

text

2. Install dependencies

npm install

text

3. Create a `.env` file in the root and add your environment variables (e.g., MongoDB URI, session secrets)

4. Start the application

npm start

text

5. Open your browser at `http://localhost:3000`

## Usage

- Register a new user on the sign-up page
- Login securely to access your document storage dashboard
- Upload and manage your documents (future releases will include enhanced organization features)
- Navigate the site on any device with a fully responsive interface

## Roadmap

- Add folder and tagging system for document organization
- Implement document versioning and activity logs
- Enable document sharing with user permissions
- Build search functionality within stored documents
- Support OAuth and social login options

## Contributing

Contributions welcome! Feel free to fork the repo and submit pull requests for:

- Bug fixes
- UI/UX improvements
- New feature development

## License

This project is licensed under the MIT License.

---

Made with ❤️ for efficient document management.