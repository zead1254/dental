const express = require('express');
const session = require('express-session');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const fs = require('fs');

const app = express();

// In-memory storage for demo
let files = [];

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false
}));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/year/:year', (req, res) => {
  const year = req.params.year;
  // Mock subjects for now
  const subjects = {
    1: ['Anatomy', 'Physiology', 'Biochemistry'],
    2: ['Pathology', 'Microbiology', 'Pharmacology'],
    3: ['Oral Surgery', 'Periodontology', 'Endodontics'],
    4: ['Prosthodontics', 'Orthodontics', 'Pedodontics'],
    5: ['Oral Medicine', 'Community Dentistry']
  };
  res.render('year', { year, subjects: subjects[year] || [] });
});

app.get('/subject/:year/:subject', (req, res) => {
  const { year, subject } = req.params;
  const filteredFiles = files.filter(f => f.year === parseInt(year) && f.subject === subject);
  res.render('subject', { year, subject, files: filteredFiles });
});

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'public/uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Upload route
app.post('/upload', upload.single('file'), async (req, res) => {
  const { year, subject, category, uploader } = req.body;
  const file = req.file;
  if (!file) {
    return res.json({ success: false, message: 'No file uploaded' });
  }
  try {
    const newFile = new File({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      year: parseInt(year),
      subject,
      category,
      uploader
    });
    await newFile.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.json({ success: false });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
