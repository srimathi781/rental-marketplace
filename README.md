# Rental Hunter - Frontend only

A simple React + Vite rental marketplace made with separate files for each page and component.

## Run in VS Code
1. Extract `Rental-Hunter.zip`.
2. Open the `rental-hunter` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown in the terminal (usually http://localhost:5173).

## Demo admin login
- Email: admin@rentalhunter.com
- Password: admin123

## Features
- Login and signup before opening the home page
- Separate admin login and dashboard
- Electronics, Fashion, Jewellery and Furniture pages
- Product details, weekly prices and low-to-high / high-to-low sorting
- Cart, favourites and demo checkout
- Admin product Create, Read, Update and Delete
- Admin accepts or rejects orders; user can see the status under My Orders
- 404 page
- Browser localStorage used for demo data

## Note
This is frontend-only. User accounts, products, cart, favourites and orders are stored in browser localStorage. For this demo, user and admin should use the same browser profile to share orders. Payment is simulated; no real payment is collected. Do not use real passwords.
