# Tech Assessment 

## Packages & Versions
This project uses the following key dependencies:

- **React** (v19.x) – UI framework  
- **TypeScript** (v5.x) – Type safety  
- **React Router DOM** (v6.x) – Navigation and routing  
- **@mui/icons-material** (v7.x) – Material UI icons  
- **Jest** (v29.x) – Testing framework  
- **ts-jest** (v29.x) – TypeScript preprocessor for Jest  
- **@testing-library/react** (v14.x) – React testing utilities  
- **@testing-library/jest-dom** (v6.x) – Custom Jest matchers  

---

## Features
- **Search launches** – Search bar to filter SpaceX launches  
- **Favourites toggle** – Mark/unmark launches as favourites  
- **Launch details page** – View detailed information about a launch  
- **Pagination** – Navigate through launch results  
- **Grid layout** – 3-column responsive grid for launch cards  
- **Image handling** – Placeholder images for cards and details  
- **Navigation** – Implemented with React Router DOM  

---

## Navigation
- `/` → Home page with list of launches  
- `/launch/:id` → Launch details page  
- Favourites toggle available on the home page  

---

## Setup & Development

### 1. Clone the repository

git clone https://github.com/r-shanmugam/tech-assessment-rabobank.git
cd tech-assessment-rabobank

---

### 2. Install dependencies

npm install

---

### 3. Run development server

npm run dev

---

## Running Tests

### 1. Ensure test environment is installed

npm install --save-dev jest ts-jest @types/jest @testing-library/react @testing-library/jest-dom identity-obj-proxy jest-environment-jsdom

---

### 2. Run tests

npm test

---

### 3. Jest Configuration Highlights

testEnvironment: "jest-environment-jsdom"

---

## Feature Improvements

### React Query Integration  

Pagination and caching are now managed using React Query (TanStack Query).
This provides:

- **Automatic caching of launch data**
- **Smooth pagination with keepPreviousData**
- **Background refetching for fresh data**
- **Cleaner code with less manual state management**

---

## Image Handling Restriction 

Due to prohibited activities, images from client response URLs cannot be used directly.
Instead:

- **Placeholder images are displayed for launches and details**

- **Safe fallback images ensure consistent UI without broken links**

---