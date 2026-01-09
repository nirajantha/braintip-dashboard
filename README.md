# Braintip Dashboard

Braintip is a modern admin dashboard built with **React**, **Redux**, **TypeScript**, **Tailwind CSS**, and **Ant Design**. It provides real-time product insights, category management, and sales analytics. This dashboard demonstrates a clean UI, dynamic sidebar, and data visualization using charts.

---

## Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Technologies](#technologies)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Usage](#usage)
- [Possible Improvements](#possible-improvements)
- [License](#license)
- [Author](#author)

---

## Demo

![Dashboard Screenshot](./src/assets/screenshots/dashboard.png)
![Product page Screenshot](./src/assets/screenshots/product.png)
![Product details Screenshot](./src/assets/screenshots/productDetails.png)

## Features

- Dynamic **Sidebar** with multiple categories (Menu, General)
- **Dashboard cards** showing:
  - Total Products
  - Highest Rated Products
  - Most Sold Products
  - Category Count
- **Top products and alerts** for low-stock/high-rated items
- **Weekly Sales Chart** for visual analytics
- **Redux-powered** state management
- Product data fetched from API

---

## Technologies

- **React** – Frontend library
- **Redux** – State management
- **TypeScript** – Type safety
- **Tailwind CSS** – Utility-first styling
- **Ant Design** – UI components
- **React Router v6** – Routing
- **Vite** – Project bundler
- **Axios / Fetch API** – API requests

---

## Environment Variables

The project uses **Vite environment variables**. Create a `.env` file in the project root:

## Installation

Clone the repository:
git clone https://github.com/nirajantha/braintip-dashboard.git

Navigate to the project folder:
cd braintip-dashboard

Install dependencies:
[![Node.js](https://img.shields.io/badge/Node-20.19.0-green)](https://nodejs.org/)
npm install

Create a .env file in the root:
VITE_API_URL=https://dummyjson.com

Start the development server:
npm run dev

## usage

Use the Sidebar to navigate between Dashboard and other sections.
Click on cards to see detailed product listings or charts.
Top products and alerts show items that need attention.
Weekly sales chart visualizes product performance over time.

## Possible Improvements

Here are some areas where this project can be enhanced:

Responsiveness
Optimize the dashboard for smaller screens:
Collapse sidebar into icons on mobile.
Make cards stack vertically instead of horizontally.
Adjust chart sizes dynamically.
Virtualization for large data

If the product list grows large, implement virtualization (e.g., using react-window or react-virtualized) to improve performance and reduce DOM rendering time.
Better state management
Use Redux Toolkit and createAsyncThunk for cleaner async actions.
Dark mode / theme toggle
Add a toggle to switch between light and dark themes.
Unit & integration tests
Use Jest and React Testing Library to ensure components work as expected.

## Author

Er. Nirajan Thapa
GitHub: https://github.com/nirajantha
LinkedIn: https://www.linkedin.com/in/er-nirajan-thapa-319b9624a/
Email: nnirajanthapaa@gmail.com
