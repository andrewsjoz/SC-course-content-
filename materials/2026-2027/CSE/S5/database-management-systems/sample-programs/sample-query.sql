-- Sample SQL — demonstration material
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(50)
);

SELECT name, department
FROM students
WHERE department = 'CSE'
ORDER BY name;
