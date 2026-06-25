import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./dev.db', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    
    db.serialize(() => {
      // Existing Tables
      db.run(`CREATE TABLE IF NOT EXISTS Officer (
        id TEXT PRIMARY KEY,
        name TEXT,
        role TEXT,
        shortCode TEXT,
        pno TEXT,
        phone TEXT,
        lat TEXT,
        lng TEXT,
        location TEXT,
        zone TEXT,
        range TEXT,
        district TEXT,
        thana TEXT,
        status TEXT DEFAULT 'AVAILABLE'
      )`);
      
      db.run(`CREATE TABLE IF NOT EXISTS Duty (
        id TEXT PRIMARY KEY,
        title TEXT,
        description TEXT,
        priority TEXT,
        points INTEGER,
        dueDate TEXT,
        latitude TEXT,
        longitude TEXT,
        address TEXT,
        status TEXT DEFAULT 'ASSIGNED',
        officerId TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(officerId) REFERENCES Officer(id)
      )`);
      
      // New Jurisdiction Table
      db.run(`DROP TABLE IF EXISTS Jurisdiction`);
      db.run(`CREATE TABLE IF NOT EXISTS Jurisdiction (
        id TEXT PRIMARY KEY,
        hq TEXT,
        zone TEXT,
        range TEXT,
        district TEXT,
        station TEXT,
        shoName TEXT,
        cugNumber TEXT
      )`);

      // Seed Jurisdiction data if empty
      db.get("SELECT COUNT(*) as count FROM Jurisdiction", (err, row: any) => {
        if (!err && row.count === 0) {
          console.log('Seeding Jurisdiction database from jurisdictions.json...');
          const insertStmt = db.prepare("INSERT INTO Jurisdiction VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
          
          try {
            const dataPath = path.join(__dirname, 'jurisdictions.json');
            // Check if running from dist or src
            const finalPath = fs.existsSync(dataPath) ? dataPath : path.join(__dirname, '../src/jurisdictions.json');
            
            const rawData = fs.readFileSync(finalPath, 'utf8');
            const parsedData = JSON.parse(rawData);
            
            for (const hq in parsedData) {
              for (const zone in parsedData[hq]) {
                for (const range in parsedData[hq][zone]) {
                  for (const district in parsedData[hq][zone][range]) {
                    const stations = parsedData[hq][zone][range][district];
                    for (const station of stations) {
                      const dummyShoName = "निरीक्षक " + ["राम", "श्याम", "अशोक", "विजय", "संजय", "अनिल", "सुनील", "राजेश", "दीपक"][Math.floor(Math.random()*9)] + " " + ["कुमार", "सिंह", "यादव", "शर्मा", "वर्मा", "पांडेय"][Math.floor(Math.random()*6)];
                      const dummyCugNumber = "94544" + Math.floor(10000 + Math.random() * 90000);
                      insertStmt.run(crypto.randomUUID(), hq, zone, range, district, station, dummyShoName, dummyCugNumber);
                    }
                  }
                }
              }
            }
          } catch (error) {
            console.error('Error seeding jurisdictions:', error);
          } finally {
            insertStmt.finalize();
          }
        }
      });

      db.get("SELECT COUNT(*) as count FROM Officer", (err, row: any) => {
        if (!err && row.count === 0) {
          const insertStmt = db.prepare("INSERT INTO Officer VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
          
          const officers = [
            { id: crypto.randomUUID(), name: "राजेश कुमार (Rajesh Kumar)", role: "आरक्षी (Constable)", code: "र", pno: "PNO-8839201", phone: "9876543211", lat: "28.3640", lng: "79.4280", loc: "यू.पी. कोतवाली", zone: "Bareilly Zone", range: "Bareilly Range", district: "Bareilly", thana: "Kotwali", status: "ड्यूटी पर" },
            { id: crypto.randomUUID(), name: "प्रिया शर्मा (Priya Sharma)", role: "निरीक्षक (Inspector)", code: "प", pno: "PNO-9481239", phone: "9876543212", lat: "28.3700", lng: "79.4350", loc: "क़िला", zone: "Bareilly Zone", range: "Bareilly Range", district: "Bareilly", thana: "Qila", status: "उपलब्ध" },
            { id: crypto.randomUUID(), name: "अनिल सिंह (Anil Singh)", role: "उप-निरीक्षक (Sub-Inspector)", code: "अ", pno: "PNO-7362819", phone: "9876543213", lat: "28.8386", lng: "78.7733", loc: "सिविल लाइंस, मुरादाबाद", zone: "Bareilly Zone", range: "Moradabad Range", district: "Moradabad", thana: "Civil Lines", status: "ड्यूटी पर" },
            { id: crypto.randomUUID(), name: "विक्रम यादव (Vikram Yadav)", role: "आरक्षी (Constable)", code: "व", pno: "PNO-8237192", phone: "9876543214", lat: "26.8467", lng: "80.9462", loc: "हज़रतगंज, लखनऊ", zone: "Lucknow Zone", range: "Lucknow Range", district: "Lucknow", thana: "Hazratganj", status: "उपलब्ध" },
            { id: crypto.randomUUID(), name: "सुनीता देवी (Sunita Devi)", role: "आरक्षी (Constable)", code: "स", pno: "PNO-9182371", phone: "9876543215", lat: "26.8500", lng: "80.9500", loc: "गोमती नगर, लखनऊ", zone: "Lucknow Zone", range: "Lucknow Range", district: "Lucknow", thana: "Gomti Nagar", status: "उपलब्ध" },
            { id: crypto.randomUUID(), name: "रामकुमार वर्मा (Ramkumar Verma)", role: "आरक्षी (Constable)", code: "र", pno: "PNO-8372619", phone: "9876543216", lat: "28.3520", lng: "79.4080", loc: "यू.पी. कोतवाली", zone: "Bareilly Zone", range: "Bareilly Range", district: "Bareilly", thana: "Kotwali", status: "उपलब्ध" }
          ];

          officers.forEach(o => {
            insertStmt.run(o.id, o.name, o.role, o.code, o.pno, o.phone, o.lat, o.lng, o.loc, o.zone, o.range, o.district, o.thana, o.status);
          });
          insertStmt.finalize();

          db.get("SELECT COUNT(*) as count FROM Duty", (err, dutyRow: any) => {
            if (!err && dutyRow.count === 0) {
              const dutyStmt = db.prepare("INSERT INTO Duty (id, title, description, priority, points, dueDate, latitude, longitude, address, status, officerId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
              
              dutyStmt.run(crypto.randomUUID(), "वीआईपी सुरक्षा ड्यूटी (VIP Security)", "मुख्यमंत्री के दौरे के लिए सुरक्षा व्यवस्था।", "उच्च (High)", 50, "25-06-2026", "28.3670", "79.4300", "सर्किट हाउस, बरेली", "ASSIGNED", officers[1].id);
              dutyStmt.run(crypto.randomUUID(), "रात की गश्त (Night Patrol)", "सिविल लाइंस क्षेत्र में नियमित रात्रि गश्त।", "मध्यम (Medium)", 20, "26-06-2026", "28.3500", "79.4200", "सिविल लाइंस, बरेली", "COMPLETED", officers[0].id);
              dutyStmt.run(crypto.randomUUID(), "यातायात नियंत्रण (Traffic Control)", "चौपला चौराहे पर यातायात प्रबंधन।", "सामान्य (Low)", 10, "27-06-2026", "28.3550", "79.4180", "चौपला चौराहा", "ASSIGNED", officers[2].id);
              dutyStmt.run(crypto.randomUUID(), "त्योहार सुरक्षा (Festival Security)", "होली के अवसर पर बाजार में भीड़ नियंत्रण।", "उच्च (High)", 30, "25-06-2026", "28.3600", "79.4250", "बड़ा बाजार", "ASSIGNED", officers[4].id);

              dutyStmt.finalize();
            }
          });
        }
      });
    });
  }
});

app.get('/api/officers', (req, res) => {
  const { level, value } = req.query;
  let query = "SELECT * FROM Officer";
  let params: any[] = [];
  
  if (level && value && level !== 'DGP HQ') {
    const allowedLevels = ['zone', 'range', 'district', 'thana'];
    const safeLevel = allowedLevels.includes(level as string) ? level : null;
    
    if (safeLevel) {
      query += ` WHERE ${safeLevel} = ?`;
      params.push(value);
    }
  }
  
  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: "Failed to fetch officers" });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/duties', (req, res) => {
  const { title, officerId, description, priority, points, dueDate, latitude, longitude, address } = req.body;
  
  const id = crypto.randomUUID();
  const stmt = db.prepare(`INSERT INTO Duty (id, title, description, priority, points, dueDate, latitude, longitude, address, officerId) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    
  stmt.run([id, title, description, priority, parseInt(points, 10), dueDate, latitude, longitude, address, officerId], function(err) {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to assign duty" });
      return;
    }
    res.json({ id, title, status: 'ASSIGNED' });
  });
  stmt.finalize();
});

app.get('/api/duties', (req, res) => {
  const { level, value } = req.query;
  
  let query = `
    SELECT Duty.*, Officer.name as officerName, Officer.role as officerRole, Officer.zone, Officer.range, Officer.district, Officer.thana 
    FROM Duty 
    LEFT JOIN Officer ON Duty.officerId = Officer.id
  `;
  let params: any[] = [];
  
  if (level && value && level !== 'DGP HQ') {
    const allowedLevels = ['zone', 'range', 'district', 'thana'];
    const safeLevel = allowedLevels.includes(level as string) ? level : null;
    
    if (safeLevel) {
      query += ` WHERE Officer.${safeLevel} = ?`;
      params.push(value);
    }
  }
  
  query += ` ORDER BY Duty.createdAt DESC`;

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: "Failed to fetch duties" });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/jurisdictions/hierarchy', (req, res) => {
  db.all("SELECT hq, zone, range, district, station FROM Jurisdiction", [], (err, rows: any[]) => {
    if (err) {
      console.error("Failed to fetch jurisdictions", err);
      res.status(500).json({ error: "Failed to fetch jurisdictions" });
      return;
    }
    
    const hierarchy: any = {};
    
    rows.forEach(row => {
      const { hq, zone, range, district, station } = row;
      
      if (!hierarchy[hq]) hierarchy[hq] = {};
      if (!hierarchy[hq][zone]) hierarchy[hq][zone] = {};
      if (!hierarchy[hq][zone][range]) hierarchy[hq][zone][range] = {};
      if (!hierarchy[hq][zone][range][district]) hierarchy[hq][zone][range][district] = [];
      
      hierarchy[hq][zone][range][district].push(station);
    });
    
    res.json(hierarchy);
  });
});

app.get('/api/jurisdictions/details', (req, res) => {
  const { station, district } = req.query;
  
  if (!station || !district) {
    res.status(400).json({ error: "Missing station or district parameter" });
    return;
  }
  
  db.get("SELECT shoName, cugNumber FROM Jurisdiction WHERE station = ? AND district = ?", [station, district], (err, row) => {
    if (err) {
      console.error("Failed to fetch station details", err);
      res.status(500).json({ error: "Failed to fetch station details" });
      return;
    }
    
    if (!row) {
      res.status(404).json({ error: "Station not found" });
      return;
    }
    
    res.json(row);
  });
});

app.listen(PORT, () => {
  console.log(`UP Police DDMS Backend running on http://localhost:${PORT}`);
});
