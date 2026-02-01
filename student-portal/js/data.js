/* data.js */
const MOCK_DATA = {
    student: {
        id: "2024001",
        name: "Alex Doe",
        email: "alex.doe@university.edu",
        course: "Computer Science",
        semester: "6th Semester",
        gpa: 3.8
    },
    attendance: [
        { subject: "Data Structures", total: 40, attended: 36 },
        { subject: "Web Development", total: 35, attended: 32 },
        { subject: "Database Systems", total: 38, attended: 30 },
        { subject: "Operating Systems", total: 42, attended: 35 }
    ],
    announcements: [
        { id: 1, title: "Mid-Term Exam Schedule", date: "2024-03-15", priority: "high", content: "The mid-term exams will commence from March 20th. Please check the timetable section for details." },
        { id: 2, title: "Library Renovation", date: "2024-03-10", priority: "low", content: "The central library will be closed for renovation this weekend." },
        { id: 3, title: "Hackathon Registration Open", date: "2024-03-05", priority: "high", content: "Register for the annual coding hackathon before 10th March." }
    ],
    grades: [
        { subject: "Data Structures", credit: 4, grade: "A", points: 4.0 },
        { subject: "Web Development", credit: 3, grade: "A-", points: 3.7 },
        { subject: "Database Systems", credit: 4, grade: "B+", points: 3.3 },
        { subject: "Linear Algebra", credit: 3, grade: "A", points: 4.0 },
        { subject: "Ethics in AI", credit: 2, grade: "A", points: 4.0 }
    ],
    timetable: {
        Monday: [
            { subject: "Data Structures", time: "09:00 AM - 10:30 AM", room: "LH-101", type: "Lecture" },
            { subject: "Web Dev Lab", time: "11:00 AM - 01:00 PM", room: "LAB-2", type: "Lab" }
        ],
        Tuesday: [
            { subject: "Database Systems", time: "10:00 AM - 11:30 AM", room: "LH-102", type: "Lecture" },
            { subject: "Linear Algebra", time: "02:00 PM - 03:30 PM", room: "LH-105", type: "Lecture" }
        ],
        Wednesday: [
            { subject: "Operating Systems", time: "09:00 AM - 10:30 AM", room: "LH-101", type: "Lecture" },
            { subject: "Ethics in AI", time: "11:30 AM - 12:30 PM", room: "LH-201", type: "Lecture" }
        ],
        Thursday: [
            { subject: "Data Structures Lab", time: "09:00 AM - 11:00 AM", room: "LAB-1", type: "Lab" },
            { subject: "Web Development", time: "12:00 PM - 01:30 PM", room: "LH-103", type: "Lecture" }
        ],
        Friday: [
            { subject: "Database Lab", time: "02:00 PM - 04:00 PM", room: "LAB-3", type: "Lab" }
        ] // Weekend empty
    }
};

const AuthService = {
    login: (email, password) => {
        if (email && password) {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', JSON.stringify(MOCK_DATA.student));
            return true;
        }
        return false;
    },
    logout: () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    },
    checkAuth: () => {
        const isAuth = localStorage.getItem('isAuthenticated');
        if (!isAuth && !window.location.pathname.includes('index.html')) {
            window.location.href = 'index.html';
        }
    }
};
