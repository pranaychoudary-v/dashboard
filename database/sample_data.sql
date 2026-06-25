USE mru_dashboard;

INSERT INTO students (name, email, password_hash, roll_number, branch, semester, cgpa, skills, certifications)
VALUES (
  'Rohan Patel',
  'rohan.patel@mru.edu.in',
  '$2b$12$wGx7S4GHTtPTIlf3UZ9B3e.2BG2Xav3vwKY8plmZJe07m5pB4Zr0K',
  'MRU22CSE1048',
  'Computer Science & Engineering',
  5,
  8.45,
  'Python,React,SQL,Machine Learning,Data Structures',
  'AWS Cloud Foundations,NPTEL DBMS,Python for Data Science'
)
ON DUPLICATE KEY UPDATE cgpa = VALUES(cgpa);

INSERT INTO faculty (name, email, password_hash, department, designation)
VALUES (
  'Dr. Ananya Rao',
  'ananya.rao@mru.edu.in',
  '$2b$12$wGx7S4GHTtPTIlf3UZ9B3e.2BG2Xav3vwKY8plmZJe07m5pB4Zr0K',
  'Computer Science & Engineering',
  'Associate Professor'
)
ON DUPLICATE KEY UPDATE designation = VALUES(designation);

INSERT INTO attendance (student_id, subject, month, percentage, risk_level) VALUES
(1, 'Data Structures', 'May', 88, 'Low'),
(1, 'Database Management', 'May', 82, 'Medium'),
(1, 'Computer Networks', 'May', 76, 'Medium'),
(1, 'AI & ML', 'May', 91, 'Low');

INSERT INTO marks (student_id, subject, internal_marks, external_marks, sgpa, cgpa, grade) VALUES
(1, 'Data Structures', 27, 64, 8.60, 8.45, 'A'),
(1, 'Database Management', 24, 59, 8.10, 8.45, 'B+'),
(1, 'Computer Networks', 23, 57, 8.00, 8.45, 'B+'),
(1, 'AI & ML', 29, 66, 9.10, 8.45, 'A+');

INSERT INTO assignments (student_id, subject, title, due_date, status) VALUES
(1, 'Data Structures', 'Hash Tables Lab Record', '2026-06-12', 'Pending'),
(1, 'Database Management', 'SQL Normalization Case Study', '2026-06-14', 'Submitted'),
(1, 'Computer Networks', 'Subnetting Worksheet', '2026-06-16', 'Pending');

INSERT INTO timetable (branch, semester, day, subject, start_time, end_time, room) VALUES
('Computer Science & Engineering', 5, 'Monday', 'Data Structures', '09:00:00', '10:00:00', 'Room 301'),
('Computer Science & Engineering', 5, 'Monday', 'Database Management', '11:00:00', '12:00:00', 'Room 204'),
('Computer Science & Engineering', 5, 'Monday', 'Computer Networks Lab', '14:00:00', '16:00:00', 'Lab 3');

INSERT INTO exams (branch, semester, subject, exam_date, start_time, hall, result_status) VALUES
('Computer Science & Engineering', 5, 'Data Structures', '2026-06-22', '10:00:00', 'Block A-204', 'Upcoming'),
('Computer Science & Engineering', 5, 'Database Management', '2026-06-24', '10:00:00', 'Block A-205', 'Upcoming');

INSERT INTO fees (student_id, receipt_no, amount, due_date, paid_date, status) VALUES
(1, 'MRU-FEE-2501', 5200, '2026-05-20', NULL, 'Due'),
(1, 'MRU-FEE-2402', 48000, NULL, '2025-12-18', 'Paid');

INSERT INTO notifications (title, category, message) VALUES
('Mid-Sem Exam Schedule Released', 'Exam', 'The mid-semester examination timetable is available.'),
('Tech Fest 2026 Registration Open', 'Event', 'Register for coding, robotics, and AI contests.'),
('Important: Attendance Policy Update', 'Academic', 'Minimum attendance requirement remains 75%.'),
('Webinar on AI & ML', 'Seminar', 'Industry webinar scheduled this week.');

INSERT INTO placements (company, package_lpa, eligibility, application_status) VALUES
('Infosys', 6.50, 'CGPA 7.0+', 'Eligible'),
('TCS Digital', 7.20, 'CGPA 7.5+', 'Applied'),
('Accenture', 5.80, 'No active backlogs', 'Eligible');
