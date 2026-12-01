// Agentic AI Disaster Assessment & Emergency Response - Demo Prototype
// All data is simulated/sample for hackathon demonstration.

const SCENARIO = {
  center: [13.0827, 80.2707],
  stats: { buildings: 128, people: 342, vehicles: 64, damaged: 39, zones: 5 }
};

const detections = [
  { id: 'D-001', cls: 'Person', bbox: [120, 210, 42, 88], lat: 13.08294, lon: 80.27052, ts: '2026-12-01T09:12:04Z', conf: 0.96, priority: 'critical' },
  { id: 'D-002', cls: 'Vehicle', bbox: [410, 260, 140, 72], lat: 13.08271, lon: 80.27136, ts: '2026-12-01T09:12:10Z', conf: 0.93, priority: 'high' },
  { id: 'D-003', cls: 'Building', bbox: [240, 120, 190, 150], lat: 13.08328, lon: 80.27082, ts: '2026-12-01T09:12:18Z', conf: 0.91, priority: 'critical' },
  { id: 'D-004', cls: 'Person', bbox: [530, 230, 38, 82], lat: 13.08282, lon: 80.27178, ts: '2026-12-01T09:12:22Z', conf: 0.94, priority: 'critical' },
  { id: 'D-005', cls: 'Vehicle', bbox: [80, 320, 160, 78], lat: 13.08239, lon: 80.27019, ts: '2026-12-01T09:12:26Z', conf: 0.89, priority: 'high' },
  { id: 'D-006', cls: 'Building', bbox: [560, 90, 210, 170], lat: 13.08341, lon: 80.27194, ts: '2026-12-01T09:12:31Z', conf: 0.90, priority: 'medium' },
  { id: 'D-007', cls: 'Person', bbox: [305, 245, 35, 76], lat: 13.08274, lon: 80.27099, ts: '2026-12-01T09:12:35Z', conf: 0.95, priority: 'critical' },
  { id: 'D-008', cls: 'Affected Area', bbox: [30, 60, 740, 420], lat: 13.08270, lon: 80.27070, ts: '2026-12-01T09:12:40Z', conf: 0.88, priority: 'high' }
];

const zones = [
  { name: 'Zone A - Adyar Riverbank', score: 96, level: 'critical', people: 74, details: 'Rising water, 12 stranded persons, 2 collapsed structures.' },
  { name: 'Zone B - Kotturpuram Lowlands', score: 88, level: 'critical', people: 51, details: 'Flooded residential block, limited road access.' },
  { name: 'Zone C - Saidapet Bridge Approach', score: 79, level: 'high', people: 33, details: 'Vehicles stranded, road partially submerged.' },
  { name: 'Zone D - Anna Nagar Extension', score: 63, level: 'high', people: 22, details: 'Building damage reported, medical assistance needed.' },
  { name: 'Zone E - T. Nagar Shelter Route', score: 41, level: 'safe', people: 8, details: 'Accessible route, shelter capacity available.' }
];

const priorityLocations = [
  { location: 'Zone A - Adyar Riverbank', priority: 'Critical', score: 96, people: 74, access: 'Boat only', why: 'Highest life-risk concentration: 74 people, rising water, and collapsed structures. Nearest safe road is blocked, so boat rescue is the fastest viable option.' },
  { location: 'Zone B - Kotturpuram Lowlands', priority: 'Critical', score: 88, people: 51, access: 'Partial road', why: 'Dense residential flooding with limited egress. Partial road access allows combined vehicle and boat evacuation, reducing time-to-shelter.' },
  { location: 'Zone C - Saidapet Bridge Approach', priority: 'High', score: 79, people: 33, access: 'Accessible road', why: 'Stranded vehicles create secondary risk. Accessible roads enable rapid medical and towing support before water level rises further.' },
  { location: 'Zone D - Anna Nagar Extension', priority: 'High', score: 63, people: 22, access: 'Accessible road', why: 'Moderate population exposure with building damage. Prioritized for medical unit deployment and structural assessment.' },
  { location: 'Zone E - T. Nagar Shelter Route', priority: 'Medium', score: 41, people: 8, access: 'Open road', why: 'Low immediate danger but important as evacuation corridor and shelter intake point; supply staging here improves overall response throughput.' }
];

const resourcePlan = [
  { location: 'Zone A - Adyar Riverbank', teams: 'Rescue Team Alpha, NDRF-2', boats: 3, medical: '2 paramedic units', supplies: 'Life jackets, water, blankets' },
  { location: 'Zone B - Kotturpuram Lowlands', teams: 'Rescue Team Bravo', boats: 2, medical: '1 mobile clinic', supplies: 'Food kits, water, first aid' },
  { location: 'Zone C - Saidapet Bridge Approach', teams: 'Traffic & Rescue Delta', boats: 1, medical: '1 ambulance', supplies: 'Flares, tow kit, first aid' },
  { location: 'Zone D - Anna Nagar Extension', teams: 'Medical Team Echo', boats: 0, medical: '2 ambulances', supplies: 'Trauma kits, medicines' },
  { location: 'Zone E - T. Nagar Shelter Route', teams: 'Logistics Team Foxtrot', boats: 0, medical: '1 first-aid post', supplies: 'Shelter kits, water, food' }
];

const routes = [
  { name: 'Route R1: Command Center â†’ Zone C', path: 'EOC Staging â†’ Anna Salai â†’ Saidapet Bridge (accessible)', eta: '12 min', status: 'Open', note: 'Primary road access; avoid submerged underpass at KM 3.2.' },
  { name: 'Route R2: Command Center â†’ Zone D', path: 'EOC Staging â†’ Inner Ring Rd â†’ Anna Nagar Extension', eta: '18 min', status: 'Open', note: 'Fully accessible; suitable for ambulances and supply trucks.' },
  { name: 'Route R3: Zone C â†’ Zone B (partial)', path: 'Saidapet Bridge â†’ Kotturpuram Main Rd â†’ Boat launch point', eta: '25 min', status: 'Partial', note: 'Last 700m flooded; transfer to boats at launch point B-L1.' },
  { name: 'Route R4: Boat Corridor â†’ Zone A', path: 'Boat launch B-L1 â†’ Adyar Riverbank Sector A1-A3', eta: '15 min', status: 'Boat only', note: 'Only safe approach to Zone A. Maintain GPS check-ins every 5 min.' },
  { name: 'Route R5: Zone D â†’ T. Nagar Shelter', path: 'Anna Nagar Extension â†’ Mount Rd â†’ T. Nagar Community Shelter', eta: '20 min', status: 'Open', note: 'Evacuation corridor to shelter; capacity 250 persons.' }
];

const agents = [
  { id: 'img', icon: 'ðŸ›°ï¸', name: 'Image Interpretation Agent', status: 'Complete', output: 'Identified 342 people, 64 vehicles, 128 buildings, and 5 flooded segments from UAV/satellite inputs. Confidence avg 0.92.', time: '09:12:41Z' },
  { id: 'dmg', icon: 'ðŸšï¸', name: 'Damage Analysis Agent', status: 'Complete', output: 'Classified 39 buildings as damaged (18 severe, 21 moderate). Flood-water overlap indicates 30.5% structural impact in AOI.', time: '09:12:45Z' },
  { id: 'spatial', icon: 'ðŸ§­', name: 'Spatial Reasoning Agent', status: 'Complete', output: 'Georeferenced detections with mean 6.42 m error. Mapped blocked roads and identified 3 accessible corridors and 1 boat-only corridor.', time: '09:12:49Z' },
  { id: 'prio', icon: 'âš–ï¸', name: 'Prioritisation Agent', status: 'Complete', output: 'Ranked 5 zones by life risk, accessibility, and damage severity. Zone A scored 96/100 (critical) requiring immediate boat rescue.', time: '09:12:53Z' },
  { id: 'resp', icon: 'ðŸš‘', name: 'Emergency Response Planning Agent', status: 'Complete', output: 'Generated dispatch plan: 5 teams, 6 boats, 7 medical units. Assigned accessible routes and shelter corridor with supply staging.', time: '09:12:58Z' }
];

const agentTimeline = [
  { time: '09:12:41Z', text: '<strong>Image Interpretation</strong> passed 542 detections and confidence map to <strong>Damage Analysis</strong>.' },
  { time: '09:12:45Z', text: '<strong>Damage Analysis</strong> shared damaged-building layer and severity scores with <strong>Spatial Reasoning</strong>.' },
  { time: '09:12:49Z', text: '<strong>Spatial Reasoning</strong> produced georeferenced features, road accessibility, and error report for <strong>Prioritisation</strong>.' },
  { time: '09:12:53Z', text: '<strong>Prioritisation</strong> ranked zones and sent critical targets to <strong>Emergency Response Planning</strong>.' },
  { time: '09:12:58Z', text: '<strong>Emergency Response Planning</strong> issued final dispatch, route, and resource allocation plan to command dashboard.' }
];

let map, overviewMap;
let mapLayers = {};
let geoRows = [];

// ---------- Utilities ----------
function $(id) { return document.getElementById(id); }
function fmtTime(d = new Date()) { return d.toLocaleTimeString('en-GB', { hour12: false }); }
function setClock() { $('clock').textContent = new Date().toLocaleString('en-GB', { hour12: false }); }
function severityClass(level) {
  const l = (level || '').toLowerCase();
  if (l.includes('critical')) return 'pill-red';
  if (l.includes('high')) return 'pill-orange';
  return 'pill-green';
}
function scoreColor(score) { return score >= 85 ? 'var(--red)' : score >= 60 ? 'var(--orange)' : 'var(--green)'; }

// ---------- Navigation ----------
const pageMeta = {
  dashboard: ['Dashboard', 'Flood scenario overview and operational metrics'],
  upload: ['Data Upload', 'Upload UAV/satellite imagery and run the analysis pipeline'],
  detection: ['Detection & Annotated Video', 'Simulated object detection with bounding boxes and geolocations'],
  georef: ['Georeferencing', 'Convert pixel detections to latitude/longitude and validate accuracy'],
  mapview: ['Map View', 'Interactive operational map with detections, flood, infrastructure and heatmap'],
  agents: ['Agentic AI Panel', 'Five specialized agents collaborating for emergency response'],
  response: ['Response Plan', 'Prioritized locations, routes, resources, and explainable recommendations']
};

function initNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      $(target).classList.add('active');
      const [t, s] = pageMeta[target];
      $('pageTitle').textContent = t;
      $('pageSubtitle').textContent = s;
      if (target === 'mapview' && map) setTimeout(() => map.invalidateSize(), 100);
      if (target === 'dashboard' && overviewMap) setTimeout(() => overviewMap.invalidateSize(), 100);
    });
  });
}

// ---------- Dashboard ----------
function renderStats() {
  $('statBuildings').textContent = SCENARIO.stats.buildings;
  $('statPeople').textContent = SCENARIO.stats.people;
  $('statVehicles').textContent = SCENARIO.stats.vehicles;
  $('statDamaged').textContent = SCENARIO.stats.damaged;
  $('statZones').textContent = SCENARIO.stats.zones;
}

function renderZones() {
  $('zoneList').innerHTML = zones.map(z => `
    <div class="zone-item">
      <div class="zone-top">
        <div class="zone-name">${z.name}</div>
        <div class="zone-score" style="color:${scoreColor(z.score)}">${z.score}/100</div>
      </div>
      <div class="zone-meta">${z.details}<br><strong style="color:#c7d7ee">${z.people} people affected</strong></div>
      <div class="bar-bg"><div class="bar-fill" style="width:${z.score}%;background:${scoreColor(z.score)}"></div></div>
    </div>
  `).join('');
}

function initOverviewMap() {
  overviewMap = L.map('overviewMap', { zoomControl: false, attributionControl: false }).setView(SCENARIO.center, 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(overviewMap);
  L.circle(SCENARIO.center, { radius: 700, color: '#ff4d5a', fillColor: '#ff4d5a', fillOpacity: 0.18, weight: 2 }).addTo(overviewMap);
  L.circle([13.0851, 80.2741], { radius: 350, color: '#ff9f43', fillColor: '#ff9f43', fillOpacity: 0.16, weight: 2 }).addTo(overviewMap);
  L.circle([13.0798, 80.2682], { radius: 300, color: '#ff4d5a', fillColor: '#ff4d5a', fillOpacity: 0.16, weight: 2 }).addTo(overviewMap);
  L.marker(SCENARIO.center).addTo(overviewMap).bindPopup('Command View: Adyar Basin');
}

// ---------- Upload / Analysis ----------
function initUpload() {
  $('uavInput').addEventListener('change', e => {
    const files = Array.from(e.target.files || []);
    $('uavFiles').innerHTML = files.length ? files.map(f => `<div class="file-chip">📄 ${f.name} <span class="muted">(${(f.size/1024/1024).toFixed(2)} MB)</span></div>`).join('') : '';
  });
  $('satBefore').addEventListener('change', e => { $('satBeforeName').textContent = e.target.files[0]?.name || 'No file selected'; });
  $('satAfter').addEventListener('change', e => { $('satAfterName').textContent = e.target.files[0]?.name || 'No file selected'; });

  $('runAnalysisBtn').addEventListener('click', runAnalysis);
}

function log(msg) {
  const item = document.createElement('div');
  item.className = 'log-item';
  item.innerHTML = `<span class="log-time">${fmtTime()}</span><span>${msg}</span>`;
  $('analysisLog').prepend(item);
}

async function runAnalysis() {
  const btn = $('runAnalysisBtn');
  btn.disabled = true;
  btn.textContent = '⏳ Running...';
  $('analysisStatus').textContent = 'Analysis in progress...';
  const steps = [
    'Ingesting UAV and satellite inputs (using sample data if none uploaded)...',
    'Image Interpretation Agent: detecting people, vehicles, buildings, affected areas...',
    'Damage Analysis Agent: comparing before/after imagery and classifying damage...',
    'Spatial Reasoning Agent: georeferencing detections to lat/lon...',
    'Prioritisation Agent: scoring zones by life risk, access, severity...',
    'Emergency Response Planning Agent: generating routes and resource allocation...',
    'Analysis complete. Dashboard, map, and response plan updated.'
  ];
  for (const step of steps) {
    log(step);
    await new Promise(r => setTimeout(r, 550));
  }
  $('analysisStatus').textContent = 'Analysis complete. All panels updated with latest results.';
  btn.disabled = false;
  btn.textContent = '▶ Run Analysis';
  renderAll();
  // flash agent rerun
  animateAgents();
}

// ---------- Detection ----------
function renderDetection() {
  $('detectionTableBody').innerHTML = detections.map(d => `
    <tr>
      <td>${d.id}</td>
      <td><span class="pill-tag ${severityClass(d.priority)}">${d.cls}</span></td>
      <td>[${d.bbox.join(', ')}]</td>
      <td>${d.lat.toFixed(6)}</td>
      <td>${d.lon.toFixed(6)}</td>
      <td>${d.ts.replace('T',' ').replace('Z',' UTC')}</td>
      <td>${(d.conf*100).toFixed(1)}%</td>
    </tr>
  `).join('');

  const counts = { Person:0, Vehicle:0, Building:0, 'Affected Area':0 };
  detections.forEach(d => counts[d.cls] = (counts[d.cls]||0)+1);
  const max = Math.max(...Object.values(counts), 1);
  const colors = { Person:'var(--red)', Vehicle:'var(--orange)', Building:'var(--blue)', 'Affected Area':'var(--cyan)' };
  $('detectionSummary').innerHTML = Object.entries(counts).map(([k,v]) => `
    <div class="summary-row">
      <div class="label">${k}</div>
      <div class="track"><div class="fill" style="width:${(v/max)*100}%;background:${colors[k]}"></div></div>
      <div><strong>${v}</strong></div>
    </div>
  `).join('');
  $('frameTimestamp').textContent = '2026-12-01 09:12:40 UTC';
  $('avgConfidence').textContent = (detections.reduce((a,b)=>a+b.conf,0)/detections.length*100).toFixed(1) + '%';
  $('frameObjects').textContent = detections.length;
}

function initDetectionCanvas() {
  const video = $('demoVideo');
  const canvas = $('detectionCanvas');
  const ctx = canvas.getContext('2d');
  const boxes = [
    { x:0.08, y:0.18, w:0.12, h:0.22, label:'Person 96%', color:'#ff4d5a' },
    { x:0.45, y:0.45, w:0.18, h:0.16, label:'Vehicle 93%', color:'#ff9f43' },
    { x:0.28, y:0.12, w:0.22, h:0.28, label:'Building 91%', color:'#4dabf7' },
    { x:0.62, y:0.35, w:0.09, h:0.18, label:'Person 94%', color:'#ff4d5a' },
    { x:0.05, y:0.55, w:0.9, h:0.35, label:'Affected Area 88%', color:'#22d3ee' }
  ];
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w; canvas.height = h;
    ctx.clearRect(0,0,w,h);
    boxes.forEach((b, i) => {
      // slight motion for demo feel
      const jitter = Math.sin(Date.now()/700 + i) * 2;
      const x = b.x*w + jitter, y = b.y*h, bw = b.w*w, bh = b.h*h;
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x,y,bw,bh);
      ctx.fillStyle = b.color;
      ctx.globalAlpha = 0.12;
      ctx.fillRect(x,y,bw,bh);
      ctx.globalAlpha = 1;
      ctx.font = '12px Inter, sans-serif';
      const text = b.label;
      const tw = ctx.measureText(text).width;
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(x, Math.max(0,y-20), tw+10, 20);
      ctx.fillStyle = b.color;
      ctx.fillText(text, x+5, Math.max(14,y-6));
    });
    requestAnimationFrame(draw);
  }
  video.addEventListener('loadeddata', draw);
  setTimeout(draw, 500);
}

// ---------- Georeferencing ----------
function pixelToLatLon(px, py, imgW, imgH) {
  const lat0 = parseFloat($('uavLat').value);
  const lon0 = parseFloat($('uavLon').value);
  const alt = parseFloat($('uavAlt').value);
  const focal = parseFloat($('uavFocal').value);
  const sensor = parseFloat($('uavSensor').value);
  // Simplified nadir projection. Camera angle is shown in UI; for demo we keep nadir approximation.
  const gsd = (sensor * alt) / (focal * imgW); // meters/pixel (approx)
  const dx = (px - imgW / 2) * gsd;
  const dy = (imgH / 2 - py) * gsd;
  const lat = lat0 + (dy / 111320);
  const lon = lon0 + (dx / (111320 * Math.cos(lat0 * Math.PI / 180)));
  return { lat, lon, gsd };
}

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2-lat1), dLon = toRad(lon2-lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function renderGeoref() {
  const imgW = 800, imgH = 450; // assumed frame size
  geoRows = detections.map(d => {
    const px = d.bbox[0] + d.bbox[2]/2;
    const py = d.bbox[1] + d.bbox[3]/2;
    const calc = pixelToLatLon(px, py, imgW, imgH);
    // "Ground truth" for demo: the sample lat/lon in detections; error is distance between computed and sample.
    const err = haversineMeters(calc.lat, calc.lon, d.lat, d.lon);
    return { ...d, px: px.toFixed(0), py: py.toFixed(0), calcLat: calc.lat, calcLon: calc.lon, err };
  });

  const errs = geoRows.map(r => r.err);
  const mean = errs.reduce((a,b)=>a+b,0)/errs.length;
  const min = Math.min(...errs);
  const max = Math.max(...errs);
  $('meanError').textContent = mean.toFixed(2) + ' m';
  $('minError').textContent = min.toFixed(2) + ' m';
  $('maxError').textContent = max.toFixed(2) + ' m';
  $('geoSamples').textContent = geoRows.length;
  const within = mean <= 10;
  $('geoStatus').textContent = within ? 'Within Target' : 'Above Target';
  $('geoStatus').className = within ? 'safe-text' : 'danger-text';
  $('meanError').style.color = within ? 'var(--green)' : 'var(--red)';
  $('errorMeter').style.width = Math.min(mean/10*100, 100) + '%';
  $('errorMeter').style.background = within ? 'linear-gradient(90deg,var(--green),#7bed9f)' : 'linear-gradient(90deg,var(--orange),var(--red))';

  $('geoTableBody').innerHTML = geoRows.map(r => {
    const ok = r.err <= 10;
    return `<tr>
      <td>${r.id}</td>
      <td>${r.cls}</td>
      <td>(${r.px}, ${r.py})</td>
      <td>${r.calcLat.toFixed(6)}</td>
      <td>${r.calcLon.toFixed(6)}</td>
      <td>${r.err.toFixed(2)}</td>
      <td><span class="pill-tag ${ok ? 'pill-green' : 'pill-red'}">${ok ? 'PASS' : 'FAIL'}</span></td>
    </tr>`;
  }).join('');
}

function initGeoref() {
  $('recalcGeoBtn').addEventListener('click', () => { renderGeoref(); log('Georeferencing recalculated with updated UAV parameters.'); });
  $('downloadGeoJson').addEventListener('click', () => window.location.href = '/download/geojson');
  $('downloadCsv').addEventListener('click', () => window.location.href = '/download/csv');
}

// ---------- Map ----------
function initMap() {
  map = L.map('opsMap').setView(SCENARIO.center, 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);

  // Detections
  const detLayer = L.layerGroup();
  detections.filter(d => d.cls !== 'Affected Area').forEach(d => {
    const color = d.cls === 'Person' ? '#ff4d5a' : d.cls === 'Vehicle' ? '#ff9f43' : '#4dabf7';
    L.circleMarker([d.lat, d.lon], { radius: 8, color, fillColor: color, fillOpacity: 0.8, weight: 2 })
      .bindPopup(`<strong>${d.cls}</strong> (${d.id})<br>Lat: ${d.lat.toFixed(6)}<br>Lon: ${d.lon.toFixed(6)}<br>Time: ${d.ts}<br>Priority: ${d.priority}`)
      .addTo(detLayer);
  });

  // Flooded areas
  const floodLayer = L.layerGroup();
  L.polygon([[13.0812,80.2688],[13.0842,80.2695],[13.0840,80.2728],[13.0810,80.2732]], { color:'#22d3ee', fillColor:'#22d3ee', fillOpacity:0.22, weight:2 }).bindPopup('Flooded Area: Adyar Riverbank (Severity 0.82)').addTo(floodLayer);
  L.polygon([[13.0790,80.2668],[13.0808,80.2672],[13.0802,80.2700],[13.0785,80.2695]], { color:'#22d3ee', fillColor:'#22d3ee', fillOpacity:0.18, weight:2 }).bindPopup('Flooded Area: Kotturpuram Lowlands (Severity 0.75)').addTo(floodLayer);

  // Roads
  const roadLayer = L.layerGroup();
  L.polyline([[13.0855,80.2680],[13.0835,80.2710],[13.0815,80.2745]], { color:'#2ecc71', weight:4, opacity:0.9 }).bindPopup('Anna Salai Connector - Accessible').addTo(roadLayer);
  L.polyline([[13.0860,80.2730],[13.0840,80.2735],[13.0820,80.2740]], { color:'#2ecc71', weight:4, opacity:0.9 }).bindPopup('Inner Ring Rd - Accessible').addTo(roadLayer);
  L.polyline([[13.0825,80.2690],[13.0815,80.2710],[13.0800,80.2725]], { color:'#ff4d5a', weight:4, opacity:0.8, dashArray:'8 8' }).bindPopup('Riverbank Rd - BLOCKED (flooded)').addTo(roadLayer);
  L.polyline([[13.0805,80.2675],[13.0795,80.2695]], { color:'#ff9f43', weight:4, opacity:0.85, dashArray:'8 8' }).bindPopup('Kotturpuram Main Rd - Partial access').addTo(roadLayer);

  // Infrastructure
  const infraLayer = L.layerGroup();
  const hospIcon = L.divIcon({ className:'', html:'<div style="font-size:22px">🏥</div>', iconSize:[24,24], iconAnchor:[12,12] });
  const shelterIcon = L.divIcon({ className:'', html:'<div style="font-size:22px">⛺</div>', iconSize:[24,24], iconAnchor:[12,12] });
  L.marker([13.0862, 80.2755], {icon: hospIcon}).bindPopup('<strong>City General Hospital</strong><br>Capacity: 40 beds available<br>Status: Operational').addTo(infraLayer);
  L.marker([13.0875, 80.2685], {icon: hospIcon}).bindPopup('<strong>Govt. Medical Unit</strong><br>Emergency response ready').addTo(infraLayer);
  L.marker([13.0848, 80.2668], {icon: shelterIcon}).bindPopup('<strong>T. Nagar Community Shelter</strong><br>Capacity: 250 persons<br>Current: 82').addTo(infraLayer);
  L.marker([13.0785, 80.2735], {icon: shelterIcon}).bindPopup('<strong>Adyar Relief Shelter</strong><br>Capacity: 150 persons<br>Current: 110').addTo(infraLayer);

  // Heatmap
  const heatPoints = [
    [13.0829,80.2705,0.95],[13.0827,80.2708,0.9],[13.0832,80.2708,0.85],[13.0819,80.2719,0.8],
    [13.0824,80.2702,0.75],[13.0810,80.2690,0.88],[13.0798,80.2682,0.92],[13.0851,80.2741,0.6],
    [13.0836,80.2733,0.7],[13.0842,80.2761,0.45],[13.0805,80.2685,0.78]
  ];
  const heatLayer = L.heatLayer(heatPoints, { radius: 28, blur: 20, maxZoom: 17, gradient: {0.3:'#2ecc71', 0.6:'#ff9f43', 1:'#ff4d5a'} });

  mapLayers = { detections: detLayer, flood: floodLayer, roads: roadLayer, infra: infraLayer, heat: heatLayer };
  detLayer.addTo(map); floodLayer.addTo(map); roadLayer.addTo(map); infraLayer.addTo(map); heatLayer.addTo(map);

  $('layerDetections').addEventListener('change', e => toggleLayer('detections', e.target.checked));
  $('layerFlood').addEventListener('change', e => toggleLayer('flood', e.target.checked));
  $('layerRoads').addEventListener('change', e => toggleLayer('roads', e.target.checked));
  $('layerInfra').addEventListener('change', e => toggleLayer('infra', e.target.checked));
  $('layerHeat').addEventListener('change', e => toggleLayer('heat', e.target.checked));
}

function toggleLayer(name, on) {
  const layer = mapLayers[name];
  if (!layer) return;
  if (on) map.addLayer(layer); else map.removeLayer(layer);
}

// ---------- Agents ----------
function renderAgents(data = agents) {
  $('agentGrid').innerHTML = data.map(a => {
    const stClass = a.status === 'Complete' ? 'status-done' : a.status === 'Running' ? 'status-running' : 'status-wait';
    return `<div class="agent-card">
      <div class="agent-head"><div class="agent-name">${a.name}</div><div class="agent-icon">${a.icon}</div></div>
      <div class="agent-status ${stClass}">${a.status.toUpperCase()}</div>
      <div class="agent-output">${a.output}</div>
      <div class="agent-foot">Last update: ${a.time}</div>
    </div>`;
  }).join('');
}

function renderTimeline() {
  $('agentTimeline').innerHTML = agentTimeline.map(t => `
    <div class="timeline-item">
      <div class="timeline-time">${t.time}</div>
      <div class="timeline-text">${t.text}</div>
    </div>
  `).join('');
}

async function animateAgents() {
  const working = agents.map(a => ({ ...a, status: 'Waiting', output: 'Queued for input...', time: '--' }));
  renderAgents(working);
  for (let i = 0; i < agents.length; i++) {
    working[i].status = 'Running';
    working[i].output = 'Processing...';
    working[i].time = fmtTime() + 'Z';
    renderAgents([...working]);
    await new Promise(r => setTimeout(r, 450));
    working[i] = { ...agents[i], time: fmtTime() + 'Z' };
    renderAgents([...working]);
  }
  log('Agentic AI panel updated with latest coordinated outputs.');
}

function initAgents() {
  $('runAgentsBtn').addEventListener('click', animateAgents);
}

// ---------- Response Plan ----------
function renderResponse() {
  $('priorityTableBody').innerHTML = priorityLocations.map(p => `
    <tr>
      <td>${p.location}</td>
      <td><span class="pill-tag ${severityClass(p.priority)}">${p.priority}</span></td>
      <td><strong style="color:${scoreColor(p.score)}">${p.score}</strong></td>
      <td>${p.people}</td>
      <td>${p.access}</td>
    </tr>
  `).join('');

  $('resourceTableBody').innerHTML = resourcePlan.map(r => `
    <tr>
      <td>${r.location}</td>
      <td>${r.teams}</td>
      <td>${r.boats}</td>
      <td>${r.medical}</td>
      <td>${r.supplies}</td>
    </tr>
  `).join('');

  $('routesList').innerHTML = routes.map(r => {
    const cls = r.status === 'Open' ? 'pill-green' : r.status === 'Partial' ? 'pill-orange' : 'pill-red';
    return `<div class="route-item">
      <div class="route-top">
        <div class="route-name">${r.name}</div>
        <span class="pill-tag ${cls}">${r.status}</span>
      </div>
      <div class="route-path">${r.path}</div>
      <div class="route-meta">ETA: <strong style="color:#e6edf7">${r.eta}</strong> • ${r.note}</div>
    </div>`;
  }).join('');

  $('explanations').innerHTML = priorityLocations.map(p => `
    <div class="explain-item">
      <h3>${p.location} <span class="pill-tag ${severityClass(p.priority)}" style="margin-left:8px">${p.priority} • ${p.score}</span></h3>
      <p>${p.why}</p>
    </div>
  `).join('');
}

// ---------- Init ----------
function renderAll() {
  renderStats();
  renderZones();
  renderDetection();
  renderGeoref();
  renderAgents();
  renderTimeline();
  renderResponse();
}

document.addEventListener('DOMContentLoaded', () => {
  setClock();
  setInterval(setClock, 1000);
  initNav();
  initUpload();
  initGeoref();
  initAgents();
  renderAll();
  initOverviewMap();
  initDetectionCanvas();
  initMap();
  log('System initialized with sample Chennai flood scenario data.');
});
