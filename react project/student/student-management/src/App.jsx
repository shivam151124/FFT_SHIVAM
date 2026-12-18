import { useMemo, useState } from "react";
import "./App.css";

const starterStudents = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@student.alliance.edu.in", course: "Computer Science", year: "Year 3", status: "Active", initials: "AS", color: "lilac" },
  { id: 2, name: "Ananya Reddy", email: "ananya.reddy@student.alliance.edu.in", course: "Business", year: "Year 2", status: "Active", initials: "AR", color: "peach" },
  { id: 3, name: "Diya Nair", email: "diya.nair@student.alliance.edu.in", course: "Design", year: "Year 4", status: "On leave", initials: "DN", color: "blue" },
  { id: 4, name: "Rohan Mehta", email: "rohan.mehta@student.alliance.edu.in", course: "Computer Science", year: "Year 1", status: "Active", initials: "RM", color: "pink" },
  { id: 5, name: "Kavya Iyer", email: "kavya.iyer@student.alliance.edu.in", course: "Engineering", year: "Year 3", status: "Graduated", initials: "KI", color: "green" },
  { id: 6, name: "Arjun Patel", email: "arjun.patel@student.alliance.edu.in", course: "Business", year: "Year 2", status: "Active", initials: "AP", color: "yellow" },
];

const emptyForm = {
  name: "",
  email: "",
  course: "Computer Science",
  year: "Year 1",
  status: "Active",
};

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m7 10 5 5 5-5" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" /></>,
    pencil: <><path d="m16 4 4 4L8 20H4v-4L16 4Z" /><path d="m14 6 4 4" /></>,
    graduation: <><path d="m2 10 10-5 10 5-10 5-10-5Z" /><path d="M6 12v5c3 3 9 3 12 0v-5m4-2v6" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function App() {
  const todayLabel = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("alliance-university-students");
      return savedStudents ? JSON.parse(savedStudents) : starterStudents;
    } catch (error) {
      console.error("Could not load saved student records.", error);
      return starterStudents;
    }
  });
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("All courses");
  const [statusFilter, setStatusFilter] = useState("All students");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [storageError, setStorageError] = useState("");

  const saveStudents = (nextStudents) => {
    setStudents(nextStudents);
    try {
      localStorage.setItem("alliance-university-students", JSON.stringify(nextStudents));
      setStorageError("");
    } catch (error) {
      console.error("Could not save student records.", error);
      setStorageError("Changes could not be saved in this browser.");
    }
  };

  const courses = useMemo(
    () => ["All courses", ...new Set(students.map((student) => student.course))],
    [students],
  );

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery =
        !normalizedQuery ||
        [student.name, student.email, student.course].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      const matchesCourse =
        courseFilter === "All courses" || student.course === courseFilter;
      const matchesStatus =
        statusFilter === "All students" || student.status === statusFilter;
      return matchesQuery && matchesCourse && matchesStatus;
    });
  }, [students, query, courseFilter, statusFilter]);
  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(filteredStudents.length / pageSize));
  const visiblePage = Math.min(currentPage, pageCount);
  const pageStudents = filteredStudents.slice(
    (visiblePage - 1) * pageSize,
    visiblePage * pageSize,
  );
  const firstVisibleStudent = filteredStudents.length
    ? (visiblePage - 1) * pageSize + 1
    : 0;
  const lastVisibleStudent = Math.min(visiblePage * pageSize, filteredStudents.length);

  const openNewStudentForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEditStudentForm = (student) => {
    setEditingId(student.id);
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      year: student.year,
      status: student.status,
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) return;

    if (editingId !== null) {
      saveStudents(
        students.map((student) =>
          student.id === editingId
            ? { ...student, ...form, name, email, initials: getInitials(name) }
            : student,
        ),
      );
    } else {
      saveStudents([
        {
          ...form,
          name,
          email,
          id: Date.now(),
          initials: getInitials(name),
          color: ["lilac", "peach", "blue", "pink", "green", "yellow"][
            students.length % 6
          ],
        },
        ...students,
      ]);
    }
    setIsFormOpen(false);
  };

  const deleteStudent = (id) => {
    saveStudents(students.filter((student) => student.id !== id));
  };

  const activeCount = students.filter((student) => student.status === "Active").length;
  const courseCount = new Set(students.map((student) => student.course)).size;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#dashboard" aria-label="Campus home">
          <span className="brand-mark"><Icon name="graduation" size={22} /></span>
          <span>alliance<span className="brand-period">.</span></span>
        </a>

        <div className="workspace-switcher">
          <span className="workspace-avatar">N</span>
          <span className="workspace-copy">
            <strong>Alliance University</strong>
            <small>Admin workspace</small>
          </span>
          <Icon name="down" size={16} />
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item" href="#dashboard">
            <Icon name="grid" size={19} /> <span>Dashboard</span>
          </a>
          <a className="nav-item active" href="#students">
            <Icon name="users" size={19} /> <span>Students</span>
            <span className="nav-count">{students.length}</span>
          </a>
          <a className="nav-item" href="#courses" onClick={() => {
            setCourseFilter("All courses");
            setStatusFilter("All students");
            setQuery("");
            setCurrentPage(1);
          }}>
            <Icon name="book" size={19} /> <span>Courses</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon"><Icon name="graduation" size={18} /></span>
            <strong>Need a hand?</strong>
            <p>Get help managing your campus.</p>
            <a href="mailto:support@alliance.example">Contact support <Icon name="chevron" size={14} /></a>
          </div>
          <div className="profile">
            <span className="profile-avatar">JD</span>
            <span className="profile-copy"><strong>Priya Rao</strong><small>Administrator</small></span>
            <button className="icon-button profile-menu" type="button" aria-label="Profile options">
              <Icon name="dots" size={20} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={15} /><strong>Students</strong></div>
          <div className="topbar-actions">
            <span className="today-label">{todayLabel}</span>
            <span className="topbar-avatar">JD</span>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading" id="students">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> STUDENT DIRECTORY</div>
              <h1>Students</h1>
              <p className="page-description">Manage your students and keep their information up to date.</p>
            </div>
            <button className="primary-button" type="button" onClick={openNewStudentForm}>
              <Icon name="plus" size={18} /> Add student
            </button>
          </section>

          <section className="stats-grid" aria-label="Student overview">
            <article className="stat-card">
              <div className="stat-top"><span>Total students</span><span className="stat-icon lavender"><Icon name="users" size={18} /></span></div>
              <div className="stat-number">{students.length}</div>
              <div className="stat-note"><span className="stat-trend"><Icon name="check" size={13} /> All records</span> in your directory</div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Active students</span><span className="stat-icon mint"><Icon name="check" size={18} /></span></div>
              <div className="stat-number">{activeCount}</div>
              <div className="stat-note"><span className="stat-trend green-text"><span className="live-dot" /> Currently enrolled</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Courses</span><span className="stat-icon peach-bg"><Icon name="book" size={18} /></span></div>
              <div className="stat-number">{courseCount}</div>
              <div className="stat-note">Across all programs</div>
            </article>
          </section>

          <section className="directory-card" id="courses" aria-label="Student directory">
            <div className="directory-header">
              <div>
                <h2>All students <span className="record-count">{students.length}</span></h2>
                <p>A list of everyone enrolled at your university.</p>
              </div>
              <button className="secondary-button export-button" type="button" onClick={() => {
                const csvRows = [
                  ["Name", "Email", "Course", "Year", "Status"],
                  ...filteredStudents.map(({ name, email, course, year, status }) => [name, email, course, year, status]),
                ];
                const csv = csvRows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
                const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
                const link = document.createElement("a");
                link.href = url;
                link.download = "students.csv";
                link.click();
                URL.revokeObjectURL(url);
              }}>
                Export
              </button>
            </div>

            <div className="table-toolbar">
              <label className="search-field">
                <Icon name="search" size={18} />
                <input
                  type="search"
                  placeholder="Search students..."
                  value={query}
                  onChange={(event) => { setQuery(event.target.value); setCurrentPage(1); }}
                  aria-label="Search students"
                />
                <kbd>⌘ K</kbd>
              </label>
              <div className="filter-controls">
                <label className="select-wrap">
                  <span className="sr-only">Filter by course</span>
                  <select value={courseFilter} onChange={(event) => { setCourseFilter(event.target.value); setCurrentPage(1); }}>
                    {courses.map((course) => <option key={course}>{course}</option>)}
                  </select>
                  <Icon name="down" size={15} />
                </label>
                <label className="select-wrap status-select">
                  <span className="sr-only">Filter by student status</span>
                  <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setCurrentPage(1); }}>
                    {["All students", "Active", "On leave", "Graduated"].map((status) => <option key={status}>{status}</option>)}
                  </select>
                  <Icon name="down" size={15} />
                </label>
              </div>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th><span className="th-student">STUDENT <span className="sort-arrows">↕</span></span></th>
                    <th>COURSE</th>
                    <th>YEAR</th>
                    <th>STATUS</th>
                    <th><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {pageStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-cell">
                          <span className={`student-avatar ${student.color}`}>{student.initials}</span>
                          <span className="student-details"><strong>{student.name}</strong><span><Icon name="mail" size={14} />{student.email}</span></span>
                        </div>
                      </td>
                      <td><span className="course-name">{student.course}</span></td>
                      <td><span className="year-label">{student.year}</span></td>
                      <td><span className={`status-pill ${student.status.toLowerCase().replace(" ", "-")}`}><span />{student.status}</span></td>
                      <td>
                        <div className="row-actions">
                          <button className="icon-button" type="button" onClick={() => openEditStudentForm(student)} aria-label={`Edit ${student.name}`}>
                            <Icon name="pencil" size={17} />
                          </button>
                          <button className="icon-button delete-action" type="button" onClick={() => deleteStudent(student.id)} aria-label={`Delete ${student.name}`}>
                            <Icon name="trash" size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredStudents.length === 0 && (
                <div className="empty-state">
                  <span className="empty-icon"><Icon name="search" size={22} /></span>
                  <strong>No students found</strong>
                  <p>Try changing your search or filters.</p>
                  <button type="button" className="text-button" onClick={() => { setQuery(""); setCourseFilter("All courses"); setStatusFilter("All students"); }}>Clear filters</button>
                </div>
              )}
            </div>

            <div className="table-footer">
              <span>Showing <strong>{firstVisibleStudent}–{lastVisibleStudent}</strong> of <strong>{filteredStudents.length}</strong> students</span>
              <div className="pagination">
                <button className="secondary-button page-button" type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={visiblePage === 1}>Previous</button>
                <span className="page-indicator">Page {visiblePage} of {pageCount}</span>
                <button className="secondary-button page-button" type="button" onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))} disabled={visiblePage === pageCount}>Next</button>
              </div>
            </div>
          </section>
          {storageError && <p className="storage-error" role="alert">{storageError}</p>}
          <footer className="page-footer"><span>© 2025 Alliance University. All rights reserved.</span><span>Made for better learning <span className="heart">♥</span></span></footer>
        </div>
      </main>

      {isFormOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsFormOpen(false);
        }}>
          <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="student-form-title">
            <div className="modal-heading">
              <span className="modal-icon"><Icon name={editingId !== null ? "pencil" : "users"} size={20} /></span>
              <button className="icon-button modal-close" type="button" onClick={() => setIsFormOpen(false)} aria-label="Close form"><Icon name="close" size={19} /></button>
              <h2 id="student-form-title">{editingId !== null ? "Edit student" : "Add a student"}</h2>
              <p>{editingId !== null ? "Update this student's information." : "Add a new student to your directory."}</p>
            </div>
            <form onSubmit={handleSubmit}>
              <label className="form-field">Full name
                <input autoFocus required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Alex Morgan" />
              </label>
              <label className="form-field">Email address
                <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="alex@student.alliance.edu.in" />
              </label>
              <div className="form-row">
                <label className="form-field">Course
                  <select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>
                    {["Computer Science", "Business", "Design", "Engineering", "Mathematics", "Psychology"].map((course) => <option key={course}>{course}</option>)}
                  </select>
                </label>
                <label className="form-field">Year
                  <select value={form.year} onChange={(event) => setForm({ ...form, year: event.target.value })}>
                    {["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"].map((year) => <option key={year}>{year}</option>)}
                  </select>
                </label>
              </div>
              <label className="form-field">Status
                <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                  {["Active", "On leave", "Graduated"].map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
              <div className="modal-actions">
                <button className="secondary-button" type="button" onClick={() => setIsFormOpen(false)}>Cancel</button>
                <button className="primary-button" type="submit">{editingId !== null ? "Save changes" : "Add student"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;

