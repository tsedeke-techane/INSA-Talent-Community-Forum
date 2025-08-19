# INSA Talent Community Forum

This is the frontend for the INSA Talent Platform, built with Next.js, React, and Tailwind CSS.  
It provides a modern UI for students and admins to interact, answer questions, and manage talent-related activities.

## Features

- **Authentication:** Login for students and admins
- **Role-based Routing:** Redirects users based on their role
- **Notifications:** Error and success messages for login attempts
- **Sample Credentials:** Demo accounts for testing
- **Modern UI:** Built with Radix UI, Tailwind CSS, and custom components

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

```bash
git clone https://github.com/tsedeke-techane/INSA-Talent-Community-Forum.git
cd insa-frontend
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

- **Student Login:**  
  Email: `john.doe@student.insa.gov.et`  
  Password: `insa2024`

- **Admin Login:**  
  Email: `admin@insa.gov.et`  
  Password: `admin123`

## Project Structure

- `/app` — Main application pages
- `/components` — Reusable UI components
- `/lib` — Utility libraries (e.g., authentication)
- `/public` — Static assets

## Customization

- Update UI components in `/components`
- Modify authentication logic in `/lib/auth.ts`

## License

MIT

---

© 2025 INSA. Information Network Security Administration
