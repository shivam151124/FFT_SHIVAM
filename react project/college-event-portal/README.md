# CampusConnect

CampusConnect is a responsive college event portal for discovering campus activities, viewing schedules, and registering for events. It is a lightweight front-end demonstration built with HTML, CSS, JavaScript, and Bootstrap 5.

## Preview

The portal includes:

- A responsive landing page and navigation
- Six sample events across Technical, Cultural, Sports, and Workshop categories
- Search by event title, venue, category, or description
- Category filtering and a complete event schedule
- Event details and registration in a Bootstrap modal
- Browser-based registration and cancellation
- Responsive layouts for desktop, tablet, and mobile

## Run the Project

No package installation, build step, database, or backend is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. Keep an internet connection enabled so Bootstrap is loaded from its CDN.

For a more consistent local development experience, serve the folder with any static server. For example, with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## How to Use

1. Browse the event cards on the **Explore events** section.
2. Search by keyword or select a category to narrow the results.
3. Select **View details & register** for an event.
4. Complete the registration form and confirm.
5. View the confirmed registration in **My registrations**.
6. Use **Cancel registration** to remove it.

Registrations are saved to the current browser's `localStorage`, so they remain after a page refresh on the same browser and device.

## Registration Rules

The registration form validates:

- Required participant fields
- Email format
- A 10-digit mobile number
- Maximum lengths for names, IDs, and departments

A participant cannot register twice for the same event using the same email address or student ID.

## Project Structure

```text
.
├── index.html    # Page structure, Bootstrap components, and registration modal
├── style.css     # Custom theme, layout, responsive styles, and component styling
├── script.js     # Event data, filtering, rendering, validation, and persistence
└── README.md     # Project documentation
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap 5.3.3 (CDN)
- Browser `localStorage`

## Data and Privacy

This project is a front-end demo:

- Event data is hardcoded in `script.js`.
- Registrations are stored only in the current browser.
- No data is sent to a server.
- There is no authentication, shared participant list, capacity management, or email delivery.
- Avoid entering sensitive or real personal information in a demonstration.

Clearing site data for this page removes saved registrations.

## Customization

- Edit the `events` array in `script.js` to change event details.
- Update the Bootstrap theme variables and component styles in `style.css`.
- Modify page sections and markup in `index.html`.
- Change the `storageKey` in `script.js` to start a new local registration dataset.

## Browser Support

Use a current version of Chrome, Edge, Firefox, or Safari. An internet connection is required for Bootstrap's CDN assets.
