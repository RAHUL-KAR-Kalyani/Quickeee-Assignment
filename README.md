
# Quickeee – E-commerce Website

Quickeee is a frontend e-commerce website built using React. Users can browse products, add items to their shopping bag, apply coupons, proceed to checkout, and place mock orders.

The project uses mock data and simulated payment processing. No backend or real payment gateway is connected.

## Features

- Browse and view products
- Add products to the shopping bag
- Update product quantities and remove items
- Apply discount coupons
- Automatic price calculation
- Checkout with delivery address
- Multiple payment options (mock)
- Place orders using simulated payment processing
- Order success page
- Download order invoice as PDF
- Responsive design for mobile, tablet, and desktop
- Cart and order data persistence using localStorage

## Technologies Used

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Lucide React
- jsPDF

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd quickeee
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the project for production |
| `npm run preview` | Preview production build |

## Project Structure

```text
quickeee/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── redux/
│   ├── data/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

## Important Notes

- This is a frontend-only project.
- Product information and coupon data are mocked.
- Cart, coupon, and order information are stored in localStorage.
- Payments are simulated. No real money is charged.
- No backend or database is connected.

## Future Improvements

- Connect a backend API.
- Add user authentication.
- Integrate a real payment gateway.
- Add product search and filtering.
- Add an order history page.

## Author

Rahul Kar

- GitHub: https://github.com/RAHUL-KAR-Kalyani
