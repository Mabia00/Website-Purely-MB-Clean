# Purely - Skincare Digital Experience 🌿

Purely is a complete front-end ecosystem for a fictional vegan and minimalist skincare brand. The project combines a richly detailed institutional landing page (Home) with functional sections and an interactive authentication module (Login/Registration) with three-dimensional transitions.

The design was entirely based on a high-fidelity concept developed in Figma, focusing on responsive design, micro-interactions, and structural semantics.


![Preview](assets/PearlyMB.gif)



*Complete Flow: Navigation through the Home page and interactive transition in the login form.*

---

## 🚀 Features and Highlights

### 1. Landing Page (Home)
- **Hero Section:** Highlight of the main product with a clear call to action (CTA) and harmonious positioning.

- **Product Section:** Cleanly organized product cards, highlighting natural ingredients and prices.

- **Customer Testimonials:** Structured social proof to convey credibility and "Clean Beauty" aesthetics.

- **Promotional Banner:** Conversion block with minimalist design inviting the user to join the club.

- **Structured Footer:** Semantically organized navigation links and social media icons.

### 2. Authentication System (Login & Registration)
- **3D Flip:** The login form features a smooth transition on the Y-axis, rotating the card to reveal the account creation screen.

- **Synchronized Animations:** The base botanical illustrations (such as coconut and essential oils) follow the movement of the three-dimensional plane without breaking perspective or overflowing the card.

- **Immersive Visual Identity:** Replacement of the system's default pointer with a custom cursor native to the brand (`green-cursor.png`).

![Preview](assets/Greencursor.gif)

---

## 🛠️ Technologies Used

- **HTML5** (100% semantic structuring for SEO and accessibility)
- **Advanced CSS3** (Flexbox, CSS Grid, Media Queries, plus `transform-style: preserve-3d` and `backface-visibility`)
- **Vanilla JavaScript** (Manipulation of dynamic classes for rotation animation control without heavy libraries)
- **Figma** (Visual fidelity, layout study and asset export)

---

## 📦 Project Structure

![Preview](assets/Structure0.2.png)

---

## 📐 Responsiveness

The interface was meticulously calibrated to ensure the best experience on any device:

- 🖥️ **Desktop:** Expansive and immersive layout, making the most of the screen to display the products and visual identity.

- 📐 **Tablet (iPad):** Optimization of the centralized login card, using the decorative background arc (`.base-shape`) as a perfect frame.

- 📱 **Mobile (Smartphones):** Ultra-compact interface, ergonomic "pill" buttons, and intelligent collapse of secondary elements to prioritize user focus.

---

## 🧠 Learnings and Challenges Overcome

1. **3D CSS Manipulation:** In-depth understanding of three-dimensional axes (`rotateY`), perspective depth, and rotation inheritance in child elements.

2. **Responsive Conflict Resolution:** Precise management of horizontal overflows (`overflow-x: hidden`) on mobile while maintaining absolute elements on the screen.

3. **Design Fidelity:** Intensive practice in transforming complex Figma layouts into real, clean, and performant code.

---

## Preview

![Preview](assets/figmaimgg.png)

---

![Preview](assets/figmaimg.png)

---

![Preview](assets/loginfigmaimg.png)

--- Developed by Mabia! ---
