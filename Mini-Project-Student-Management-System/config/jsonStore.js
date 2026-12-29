const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataDir = path.join(__dirname, '..', 'data');
const dataFile = path.join(dataDir, 'students.json');

const SEED_STUDENTS = [
  {
    _id: 's-1001',
    rollNo: '25CS001',
    name: 'Roshani Singh',
    email: 'roshani.singh@campus.edu',
    age: 20,
    course: 'B.Tech CSE',
    year: 2,
    status: 'Active',
    enrollmentDate: '2025-08-12T00:00:00.000Z',
  },
  {
    _id: 's-1002',
    rollNo: '25IT014',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campus.edu',
    age: 21,
    course: 'B.Tech IT',
    year: 3,
    status: 'Active',
    enrollmentDate: '2024-08-10T00:00:00.000Z',
  },
  {
    _id: 's-1003',
    rollNo: '25AI009',
    name: 'Ananya Gupta',
    email: 'ananya.gupta@campus.edu',
    age: 20,
    course: 'B.Tech AI & ML',
    year: 2,
    status: 'Active',
    enrollmentDate: '2025-08-15T00:00:00.000Z',
  },
  {
    _id: 's-1004',
    rollNo: '24EC022',
    name: 'Priya Verma',
    email: 'priya.verma@campus.edu',
    age: 22,
    course: 'B.Tech ECE',
    year: 4,
    status: 'Graduated',
    enrollmentDate: '2022-08-08T00:00:00.000Z',
  },
  {
    _id: 's-1005',
    rollNo: '25CS042',
    name: 'Kabir Mehta',
    email: 'kabir.mehta@campus.edu',
    age: 19,
    course: 'B.Tech CSE',
    year: 2,
    status: 'On Leave',
    enrollmentDate: '2025-09-01T00:00:00.000Z',
  },
];

function ensureFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify(SEED_STUDENTS, null, 2), 'utf8');
  }
}

function readAll() {
  ensureFile();
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

function writeAll(rows) {
  ensureFile();
  fs.writeFileSync(dataFile, JSON.stringify(rows, null, 2), 'utf8');
}

function createId() {
  return 's-' + crypto.randomBytes(4).toString('hex');
}

module.exports = { readAll, writeAll, createId };
