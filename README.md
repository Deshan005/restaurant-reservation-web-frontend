## Restaurant Reservation Website

A modern, data-driven restaurant website built with **React, TypeScript, and Tailwind CSS**, featuring a functional reservation system with realistic availability rules and persistent storage.

---

## How to Run the Project

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the application in your browser:
   ```
   http://localhost:5173
   ```

The project runs fully on the client side and does not require a backend.

---

## Data Model Decisions

The application follows a clear separation of concerns between **data**, **logic**, and **UI components**.

### Restaurant Data
Stored in `restaurant.ts`:
- Restaurant name, location, and contact details
- Operating hours
- Closed days

### Menu Data
Stored in `menu.ts`:
- Categorized menu structure (Starters, Main Courses, Desserts)
- Each item includes a name, description, and price

### Reservation Model
Defined in `reservation.ts`:

```ts
interface Reservation {
  name: string;
  date: string;
  time: string;
  guests: number;
}
```

This structure allows easy extension without changing UI logic.

---

## Reservation & Availability Rules

The reservation system uses a dedicated logic layer to enforce realistic constraints.

### Rules Implemented
- Reservations are only allowed during predefined time slots
- Bookings are blocked on configured closed days (e.g., Sunday)
- Each time slot has a maximum guest capacity
- Fully booked time slots are disabled in the UI
- Invalid submissions are prevented with clear error messages

### Persistence
- Reservations are stored using `localStorage`
- Data survives page reloads
- Existing reservations affect future availability

### Assumptions
- Capacity is guest-based rather than table-based
- All reservations apply to a single dining area
- Time slots are fixed
- No authentication is required

---
## Admin Dashboard (Hidden Route)

An **admin-style dashboard** is implemented for inspection and testing purposes.

### How to Access
The admin page is **not linked anywhere in the UI**.

Access it by manually changing the URL:
```
http://localhost:5173/admin
```

### What the Admin Page Shows
- A list of all stored reservations (name, date, time, guests)
- Total number of reservations
- **Basic analytics** showing popular booking time slots
- An admin action to clear all stored reservations
- Dark-mode dashboard styling with subtle micro-interactions

This approach keeps admin functionality hidden from normal users while remaining developer-friendly.

---

## Notable Tradeoffs

- **No backend**
  LocalStorage is used to simulate persistence, keeping the system simple while demonstrating realistic behavior.

- **Client-side validation**
  All availability and validation logic runs in the frontend. A production system would duplicate this on the server.

- **Simplified capacity model**
  A per-slot guest limit was chosen for clarity and explainability.

---

## 👤 Author

**Deshan Wijethunga**  
BEng (Hons) Software Engineering  
University of Westminster
