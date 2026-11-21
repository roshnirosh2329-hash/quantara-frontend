# QUANTARA – Browse & Buy (Hackathon E-Commerce Web Application)

A modern, responsive, and feature-complete e-commerce single-page application built for the **QUANTARA – Browse & Buy** hackathon. Built using React, JavaScript, Vite, and custom responsive CSS.

---

## 🌟 Key Features

1. **Branding & Professional Navigation:**
   - Futuristic **QUANTARA** gradient logo with "Browse & Buy" tagline.
   - Sticky top announcement banner with hackathon coupons and 24/7 helpline.
   - Quick category sub-navigation bar.
   - Dynamic Cart counter badge with live total price preview.
   - Wishlist counter with instant heart toggle.

2. **Real-Time Instant Search:**
   - Instant search across product titles, categories, brands, and descriptions.
   - Search results count indicator and quick clear button (`✕`).
   - Clean empty state with a "Reset All Filters" button.

3. **5 Major Categories (+ All):**
   - 💻 **Electronics** (Wireless ANC Headphones, AMOLED Smartwatch, ANC Earbuds, 40W Speakers, 65W Power Bank)
   - 👗 **Fashion** (Royal Silk Anarkali Set, Slim Stretch Chinos, Handcrafted Leather Loafers, Maxi Dress, Sunglasses)
   - 🍎 **Grocery** (Kashmiri Saffron, Roasted California Almonds, Vedic Gir Cow Bilona Ghee, Arabica Coffee, Forest Honey)
   - 🏠 **Home Appliances** (RapidAir 5.5L Digital Air Fryer, 1000W Mixer Grinder, RO+UV Copper Water Purifier, BLDC Fan, Steamer)
   - ✨ **Beauty** (10% Vitamin C Serum, Hyaluronic Water Gel Moisturizer, Transferproof Lipstick Trio, SPF 50+ Sunscreen)

4. **Dynamic Promotional Homepage Banner:**
   - Auto-rotating promotional carousel highlighting hot deals across all categories.
   - Interactive slide navigation dots and quick coupon chips.
   - Trust highlights bar: Free Express Shipping (orders ₹499+), 100% Genuine Brands, 7-Day Easy Returns, Instant UPI & Card Payments.

5. **Product Cards & Indian Rupee (₹) Pricing:**
   - High-resolution curated product images.
   - Prices formatted in Indian Rupees (e.g., `₹3,499`, `₹1,299`).
   - Original MRP with strikethrough and percentage discount badges (e.g. `50% OFF`).
   - Customer star ratings and verified review counts.
   - "Quick View" modal popup with complete specifications.

6. **Working Add to Cart & Inline Stepper:**
   - Working "Add to Cart" button on every product card.
   - Once added, cards display an inline `- [count] +` stepper for instant on-card quantity updates.
   - Floating toast notification alerts on every action.

7. **Dedicated Cart Page:**
   - Switch effortlessly between Store and Cart views.
   - Full list of cart items with thumbnail, category, unit price, quantity steppers, and line totals.
   - Single-click trash icon to remove an item or "Clear Cart" button to empty cart.
   - Empty cart state with "Start Shopping" button.

8. **Automatic Price Calculation & Checkout:**
   - Automatic calculations:
     - Total MRP
     - Retail discount savings in green
     - Subtotal
     - Promo code coupon discounts
     - Delivery Fee (Free on orders ₹499+; interactive goal tracker for smaller orders)
     - Platform handling fee
     - Grand Total in Indian Rupees (₹)
   - **Promo Coupons:**
     - `QUANTARA50` - Flat ₹50 Off
     - `QUANTARA10` - 10% Instant Discount
     - `FREESHIP` - Free Delivery
   - Full Checkout modal with delivery address form, payment options (UPI, Card, COD), and successful order confirmation with generated Order ID.

9. **Live Stock Availability & Inventory Limits:**
   - Real-time stock status badges:
     - 🟢 **In Stock (X available)**
     - 🟠 **Only X left in stock - Hurry!** (when 3 or fewer remain)
     - 🔴 **Out of Stock / Sold Out** (disables purchasing)
   - Automatic stock limit guard: prevents adding more items than available in inventory.
   - "In-Stock Only" toggle filter to filter out sold-out items.

10. **Responsive Design:**
    - Clean fluid grid layout adapting smoothly to Desktop, Tablet, and Mobile screens.
    - Mobile-friendly touch buttons and responsive navigation.

---

## 🚀 How to Run the Website (For Beginners)

### Step 1: Open Terminal in the `frontend` folder

Open PowerShell or Command Prompt, then navigate to your project folder:
```powershell
cd "c:\Users\Srishti Mishra\Downloads\Quantara\frontend"
```

### Step 2: Start the Development Server

Run the development server using:
```powershell
npm run dev
```

> **Note for Windows PowerShell:** If you see an execution policy warning (`npm.ps1 cannot be loaded`), simply run:
> ```powershell
> npm.cmd run dev
> ```

### Step 3: Open in Browser

Open your browser and navigate to:
```
http://localhost:5173
```
(Or whatever port Vite displays in your terminal).

---

## 🧪 How to Build for Production

To test the optimized production build:
```powershell
npm.cmd run build
npm.cmd run preview
```

---

## 📁 Project Structure

```
frontend/
├── index.html                  # Main HTML entry with QUANTARA title and Google Fonts
├── package.json                # Project dependencies and scripts
├── vite.config.js              # Vite configuration
└── src/
    ├── main.jsx                # React DOM root render
    ├── App.jsx                 # Application layout and page router
    ├── App.css                 # Comprehensive responsive styles and theme
    ├── index.css               # Global CSS variables, reset, and typography
    ├── components/
    │   ├── Navbar.jsx          # Header, logo, search bar, cart & wishlist counters
    │   ├── HeroBanner.jsx      # Auto-rotating promotional carousel banner
    │   ├── CategoryFilter.jsx  # Category pills, sort dropdown, in-stock toggle
    │   ├── ProductCard.jsx     # Product card with rupee pricing, stock status, stepper
    │   ├── ProductGrid.jsx     # Product catalog grid with empty search handling
    │   ├── ProductModal.jsx    # Quick view details modal with specifications
    │   ├── CartPage.jsx        # Cart view, quantity controls, automatic total calculation
    │   ├── CheckoutModal.jsx   # Delivery address, UPI/Card/COD, order receipt confirmation
    │   ├── Toast.jsx           # Floating notification toast messages
    │   ├── Footer.jsx          # Professional footer with links & payment partners
    │   └── Icons.jsx           # Clean zero-dependency SVG icon system
    ├── context/
    │   ├── ShopContextInstance.js # React Context instance
    │   ├── ShopProvider.jsx    # Global state (cart, stock, search, coupons, orders)
    │   └── useShop.js          # Custom hook for easy state access
    └── data/
        └── products.js         # Curated catalog of 24 products across 5 categories
```
