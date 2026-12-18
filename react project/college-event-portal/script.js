'use strict';

const events = [
  {
    id: 1,
    title: 'Campus Hackathon',
    category: 'Technical',
    date: '2026-12-12',
    time: '09:00 AM',
    venue: 'Innovation Lab',
    symbol: '< / >',
    color: '#e6e4ff',
    description: 'Team up to design and build a working prototype in a 24-hour coding challenge. Bring your laptop. Teams may include up to four students.'
  },
  {
    id: 2,
    title: 'Rhythm & Roots',
    category: 'Cultural',
    date: '2026-12-14',
    time: '05:00 PM',
    venue: 'Main Auditorium',
    symbol: '♫',
    color: '#ffe8d8',
    description: 'Celebrate music, dance and creativity with student performances from across departments. Register to attend an evening of campus talent.'
  },
  {
    id: 3,
    title: 'Interdepartment Football',
    category: 'Sports',
    date: '2026-12-16',
    time: '07:00 AM',
    venue: 'College Sports Ground',
    symbol: '⚽',
    color: '#e0f3e6',
    description: 'Join the interdepartment football tournament. Register your interest individually; the sports coordinator will organize team selection at the venue.'
  },
  {
    id: 4,
    title: 'Design with Figma',
    category: 'Workshop',
    date: '2026-12-18',
    time: '10:00 AM',
    venue: 'Computer Lab 2',
    symbol: '✦',
    color: '#ffe1ee',
    description: 'Learn frames, auto layout, components and interactive prototypes in a practical UI/UX workshop. Bring a laptop with a Figma account.'
  },
  {
    id: 5,
    title: 'AI Ideas Forum',
    category: 'Technical',
    date: '2026-12-20',
    time: '11:00 AM',
    venue: 'Seminar Hall',
    symbol: 'AI',
    color: '#def0ff',
    description: 'Explore practical artificial intelligence through student talks, project demonstrations and a discussion on responsible AI.'
  },
  {
    id: 6,
    title: 'Creative Writing Circle',
    category: 'Workshop',
    date: '2026-12-22',
    time: '02:00 PM',
    venue: 'Central Library',
    symbol: 'Aa',
    color: '#fff1cb',
    description: 'Turn everyday experiences into stories and poetry. Join guided writing prompts, peer feedback and an optional reading session.'
  }
];

const $ = id => document.getElementById(id);

const escapeHTML = value =>
  String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));

const dateLabel = value =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

const storageKey = 'campus-connect-registrations-v1';
let registrations = [];

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');

  if (Array.isArray(stored)) {
    registrations = stored.filter(registration =>
      registration &&
      events.some(event => event.id === registration.eventId) &&
      typeof registration.email === 'string' &&
      typeof registration.fullName === 'string'
    );
  }
} catch {
  $('notice').textContent =
    'Saved registrations could not be loaded. You can still browse events.';
}

let selectedEvent = null;

function renderEvents() {
  const query = $('search').value.trim().toLowerCase();
  const category = $('category').value;

  const visible = events.filter(event =>
    (category === 'All' || event.category === category) &&
    [
      event.title,
      event.venue,
      event.description,
      event.category
    ].join(' ').toLowerCase().includes(query)
  );

  $('resultCount').textContent = `${visible.length} events to explore`;

  $('eventCards').innerHTML = visible.map(event => `
    <div class="col-md-6 col-lg-4">
      <article class="card event-card h-100">
        <div class="event-art" style="background:${event.color}">
          <span>${escapeHTML(event.symbol)}</span>
          <small>CAMPUS<br>EXPERIENCES</small>
        </div>
        <div class="card-body d-flex flex-column">
          <span class="text-primary small fw-bold mb-2">
            ${event.category.toUpperCase()}
          </span>
          <h3 class="card-title">${event.title}</h3>
          <p class="text-secondary small mb-1">
            ${dateLabel(event.date)} · ${event.time}
          </p>
          <p class="text-secondary small">${event.venue}</p>
          <button class="btn btn-outline-primary w-100 mt-auto" data-event="${event.id}">
            View details &amp; register ↗
          </button>
        </div>
      </article>
    </div>
  `).join('') || `
    <div class="col-12">
      <p class="alert alert-light border">
        No events match your search. Try another keyword or category.
      </p>
    </div>
  `;
}

function renderRegistrations() {
  $('registrationList').innerHTML = registrations.length
    ? registrations.map((registration, index) => {
        const event = events.find(
          candidate => candidate.id === registration.eventId
        );

        return `
          <article class="registration d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <span class="badge text-bg-success mb-2">Confirmed</span>
              <h3 class="fs-5">${event.title}</h3>
              <p class="mb-1">
                ${escapeHTML(registration.fullName)} ·
                ${escapeHTML(registration.studentId)} ·
                ${escapeHTML(registration.department)}
              </p>
              <p class="mb-1 small text-secondary">
                ${escapeHTML(registration.email)} ·
                ${escapeHTML(registration.phone)}
              </p>
              <p class="mb-0 small text-secondary">
                ${dateLabel(event.date)} · ${event.time} · ${event.venue}
              </p>
            </div>
            <button class="btn btn-outline-danger" data-cancel="${index}">
              Cancel registration
            </button>
          </article>
        `;
      }).join('')
    : `
      <div class="alert alert-light border">
        No registrations yet. Explore an event and reserve your place.
      </div>
    `;
}

$('search').addEventListener('input', renderEvents);
$('category').addEventListener('change', renderEvents);

$('eventCards').addEventListener('click', event => {
  const button = event.target.closest('[data-event]');

  if (!button) {
    return;
  }

  selectedEvent = events.find(
    candidate => candidate.id === Number(button.dataset.event)
  );

  $('registrationForm').reset();
  $('formMessage').textContent = '';
  $('modalTitle').textContent = selectedEvent.title;
  $('modalDescription').textContent = selectedEvent.description;
  $('modalMeta').textContent =
    `${dateLabel(selectedEvent.date)} · ${selectedEvent.time} · ${selectedEvent.venue}`;

  if (!window.bootstrap) {
    $('notice').textContent =
      'Bootstrap could not load. Connect to the internet and reload to open the registration form.';
    $('notice').scrollIntoView();
    return;
  }

  bootstrap.Modal
    .getOrCreateInstance($('eventModal'))
    .show();
});

$('registrationForm').addEventListener('submit', event => {
  event.preventDefault();

  if (!selectedEvent) {
    return;
  }

  const form = event.currentTarget;

  if (!form.reportValidity()) {
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  for (const key of Object.keys(data)) {
    data[key] = data[key].trim();
  }

  if (Object.values(data).some(value => !value)) {
    $('formMessage').textContent =
      'Please fill all fields with valid details.';
    return;
  }

  data.email = data.email.toLowerCase();

  const duplicateRegistration = registrations.some(registration =>
    registration.eventId === selectedEvent.id &&
    (
      registration.email === data.email ||
      String(registration.studentId).toLowerCase() ===
        data.studentId.toLowerCase()
    )
  );

  if (duplicateRegistration) {
    $('formMessage').textContent =
      'This email or student ID is already registered for this event.';
    return;
  }

  const next = [
    ...registrations,
    {
      ...data,
      eventId: selectedEvent.id
    }
  ];

  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    $('formMessage').textContent =
      'Registration could not be saved. Enable browser storage and try again.';
    return;
  }

  registrations = next;
  renderRegistrations();
  bootstrap.Modal.getInstance($('eventModal')).hide();
  $('notice').textContent =
    'Registration confirmed! Your participant details are shown above.';
  $('registrations').scrollIntoView({ behavior: 'smooth' });
});

$('registrationList').addEventListener('click', event => {
  const button = event.target.closest('[data-cancel]');

  if (!button) {
    return;
  }

  if (!confirm('Cancel this registration?')) {
    return;
  }

  const next = registrations.filter(
    (_, index) => index !== Number(button.dataset.cancel)
  );

  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    $('notice').textContent =
      'Cancellation could not be saved. Please try again.';
    return;
  }

  registrations = next;
  renderRegistrations();
  $('notice').textContent = 'Registration cancelled.';
});

$('scheduleRows').innerHTML = events.map(event => `
  <tr>
    <td>${dateLabel(event.date)}</td>
    <td class="fw-semibold">${event.title}</td>
    <td>${event.time}</td>
    <td>${event.venue}</td>
  </tr>
`).join('');

renderEvents();
renderRegistrations();
