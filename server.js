const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = './data/students.json';

// Ensure the data folder and file exist
if (!fs.existsSync('./data')) fs.mkdirSync('./data');
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

// GET all students
app.get('/api/students', (req, res) => {
  try {
    const students = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Error reading student data' });
  }
});

// POST new student
app.post('/api/students', (req, res) => {
  const { name, age, course, year, status } = req.body;

  // Validate input
  if (!name || !course || !year || !age || isNaN(age) || age <= 0) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const newStudent = {
    id: Date.now(),
    name,
    age,
    course,
    year,
    status: status || 'active'
  };

  try {
    const students = JSON.parse(fs.readFileSync(DATA_FILE));
    students.push(newStudent);
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
    res.json(newStudent);
  } catch (err) {
    res.status(500).json({ error: 'Error saving student' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
