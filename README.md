# 🧸 Nanny Services

A web application that helps families find experienced and reliable nannies for their children.

Users can browse nanny profiles, filter and sort caregivers, add profiles to their favorites, and book appointments.

## ✨ Features

- **Authentication** — user registration and login with Firebase Authentication.
- **Nanny Catalog** — browse nanny profiles loaded from Firebase Realtime Database.
- **Filtering & Sorting** — sort nannies by name, hourly rate, and rating.
- **Favorites** — save favorite nanny profiles. Favorites are available to authenticated users.
- **Detailed Profiles** — view additional information and reviews about each nanny.
- **Appointment Booking** — submit an appointment request using a validated form.
- **Responsive Design** — interface adapted for different screen sizes.
- **Pagination** — load nanny profiles in batches.

## 🛠️ Technologies

- React
- TypeScript
- Vite
- React Router
- Firebase Authentication
- Firebase Realtime Database
- React Hook Form
- Yup
- CSS Modules
- JavaScript (ES6+)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/karnaukhalina15-jpg/nanny-services.git
```

### 2. Navigate to the project directory

```bash
cd nanny-services
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_DATABASE_URL=your_database_url
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 5. Start the development server

```bash
npm run dev
```

## 📁 Project Structure

```text
src/
├── components/
├── context/
├── hooks/
├── pages/
├── schemas/
├── services/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

## 🔗 Links

- **GitHub Repository:** [Nanny Services](https://github.com/karnaukhalina15-jpg/nanny-services)
- **Live Demo:** [Add deployment URL]

## 👩‍💻 Author

**Alina Yevdoshenko**

Junior Full-Stack Developer

- GitHub: [karnaukhalina15-jpg](https://github.com/karnaukhalina15-jpg)
- LinkedIn: [Alina Yevdoshenko](https://www.linkedin.com/in/alina-yevdoshenko/)
