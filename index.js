const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const dataFile = path.join(__dirname, 'appointments.json');

// Ensure file exists
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([]));
}

// Doctor list (updated and expanded)
const doctors = [
  { id: 1, name: 'Dr. Asha Rao', specialty: 'General Physician', availability: 'Mon–Fri' },
  { id: 2, name: 'Dr. Rahul Sharma', specialty: 'Cardiologist', availability: 'Tue, Thu' },
  { id: 3, name: 'Dr. Meera Iyer', specialty: 'Pediatrician', availability: 'Mon, Wed, Fri' },
  { id: 4, name: 'Dr. Kiran Patel', specialty: 'Dermatologist', availability: 'Wed, Sat' },
  { id: 5, name: 'Dr. Sneha Nair', specialty: 'Neurologist', availability: 'Mon, Thu' },
  { id: 6, name: 'Dr. Abhishek Verma', specialty: 'Orthopedic Surgeon', availability: 'Tue, Fri' },
  { id: 7, name: 'Dr. Kavya Menon', specialty: 'Dentist', availability: 'Mon–Sat' },
  { id: 8, name: 'Dr. Arjun Das', specialty: 'ENT Specialist', availability: 'Wed, Sat' },
  { id: 9, name: 'Dr. Iqbal Hussain', specialty: 'Ophthalmologist', availability: 'Tue, Thu' },
  { id: 10, name: 'Dr. Pooja Shetty', specialty: 'Gynecologist', availability: 'Mon, Wed, Fri' }
];

// Routes
app.get('/api/doctors', (req, res) => {
  res.json(doctors);
});

app.get('/api/appointments', (req, res) => {
  try {
    const raw = fs.readFileSync(dataFile);
    const appts = JSON.parse(raw);
    res.json(appts);
  } catch (err) {
    res.status(500).json({ error: 'Could not read appointments' });
  }
});

app.post('/api/appointments', (req, res) => {
  const { name, phone, doctorId, date, time } = req.body;
  if (!name || !phone || !doctorId || !date || !time) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const raw = fs.readFileSync(dataFile);
    const appts = JSON.parse(raw);
    const id = appts.length ? appts[appts.length - 1].id + 1 : 1;
    const doctor = doctors.find(d => d.id === parseInt(doctorId));
    const newAppt = {
      id,
      name,
      phone,
      doctorId: parseInt(doctorId),
      doctorName: doctor ? doctor.name : '',
      date,
      time
    };
    appts.push(newAppt);
    fs.writeFileSync(dataFile, JSON.stringify(appts, null, 2));
    res.json(newAppt);
  } catch (err) {
    res.status(500).json({ error: 'Could not save appointment' });
  }
});

app.listen(PORT, () => {
  console.log('Server running on port', PORT);
});
