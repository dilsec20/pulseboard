# Pulseboard — Premium Home Page

> Built for the Acdyon Technologies Frontend Challenge (Part 2)

## Live Demo

**[https://pulseboard-96d1.onrender.com](https://pulseboard-96d1.onrender.com)**

## What is this?

A premium, responsive home page for **Pulseboard** — a real-time team activity dashboard for async-first engineering teams. This is Part 2 of the Acdyon Technologies frontend challenge.

### Highlights

- **Interactive product showcase** — a live mock dashboard built in HTML/CSS (not a screenshot), with animated pulse chart and team activity feed
- **Full dark mode** — CSS custom properties, localStorage persistence, respects `prefers-color-scheme`
- **Responsive** — tested at 390px mobile and 1440px desktop, no horizontal scroll
- **Honest copy** — zero fake testimonials, user counts, or company logos
- **Micro-interactions with restraint** — scroll-reveal, animated bar chart, subtle pulse indicators
- **Easter egg** — try the Konami code (↑↑↓↓←→←→BA) 🎮

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.2.5 (Java 17) |
| Frontend | Vanilla HTML + CSS + JavaScript |
| Fonts | Google Fonts (Inter) |
| Icons | Inline SVGs (no external deps) |

## Running Locally

### Prerequisites

- Java 17+ (JDK)
- Maven 3.8+

### Steps

```bash
# Clone the repository
git clone <repo-url>
cd assignment

# Build and run
mvn spring-boot:run
```

The app starts at **http://localhost:8080**.

### Alternative: Just open the HTML

Since the frontend is fully static, you can also open the file directly:

```
src/main/resources/static/index.html
```

## Project Structure

```
assignment/
├── pom.xml                                    # Spring Boot Maven config
├── DECISIONS.md                               # Written explanation (1 page)
├── README.md                                  # This file
└── src/main/
    ├── java/com/acdyon/pulseboardhome/
    │   └── PulseboardHomeApplication.java     # Spring Boot entry point
    └── resources/
        ├── application.properties
        └── static/
            ├── index.html                     # The home page
            ├── css/style.css                  # Design system (light + dark)
            └── js/main.js                     # Interactions & easter egg
```

## Deployment

Deploy the Spring Boot fat JAR to any free host:

```bash
# Build the JAR
mvn clean package -DskipTests

# Run the JAR
java -jar target/pulseboard-home-1.0.0.jar
```

Works on Render, Railway, or any VPS with Java 17.

## Author

Built by Dilip for the Acdyon Technologies Engineering challenge.
