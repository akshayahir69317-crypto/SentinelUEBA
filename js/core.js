/* SentinelUEBA — client-side data, auth, risk engine & ML */

const CONFIG = {
  OFFICE_HOUR_START: 9,
  OFFICE_HOUR_END: 18,
  EXCESSIVE_FILE_ACCESS: 50,
  EXCESSIVE_DOWNLOADS: 20,
  FAILED_LOGIN_THRESHOLD: 3,
  LARGE_DOWNLOAD_MB: 100,
  ADMIN_USER: 'admin',
  ADMIN_PASS: 'admin123',
};

const STORAGE_KEY = 'sentinel_ueba_data';

function getData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  return seedDatabase();
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function seedDatabase() {
  const users = [
    { id: 1, username: 'john.doe', email: 'john.doe@company.com', department: 'Engineering', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 2, username: 'jane.smith', email: 'jane.smith@company.com', department: 'Finance', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 3, username: 'mike.wilson', email: 'mike.wilson@company.com', department: 'HR', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 4, username: 'sara.patel', email: 'sara.patel@company.com', department: 'Marketing', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 5, username: 'alex.kumar', email: 'alex.kumar@company.com', department: 'IT Security', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 6, username: 'priya.sharma', email: 'priya.sharma@company.com', department: 'Operations', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 7, username: 'rahul.verma', email: 'rahul.verma@company.com', department: 'Legal', risk_score: 0, risk_level: 'Low', role: 'user' },
    { id: 8, username: 'anita.rao', email: 'anita.rao@company.com', department: 'Research', risk_score: 0, risk_level: 'Low', role: 'user' },
  ];

  const rawActivities = [
    { user_id: 1, login_time: '2025-06-01T09:15:00', ip_address: '192.168.1.10', location: 'Mumbai, India', device_info: 'Windows 11 / Chrome', files_accessed: 12, failed_login_attempts: 0, download_count: 2, download_size_mb: 15.5, is_new_device: false },
    { user_id: 1, login_time: '2025-06-10T02:30:00', ip_address: '45.33.32.156', location: 'Unknown Location', device_info: 'Linux / Firefox', files_accessed: 65, failed_login_attempts: 3, download_count: 25, download_size_mb: 150, is_new_device: true },
    { user_id: 2, login_time: '2025-06-01T08:55:00', ip_address: '192.168.1.22', location: 'Delhi, India', device_info: 'macOS / Safari', files_accessed: 8, failed_login_attempts: 0, download_count: 1, download_size_mb: 3, is_new_device: false },
    { user_id: 2, login_time: '2025-06-11T23:45:00', ip_address: '103.21.45.67', location: 'Singapore', device_info: 'Windows 10 / Edge', files_accessed: 55, failed_login_attempts: 2, download_count: 30, download_size_mb: 200, is_new_device: true },
    { user_id: 3, login_time: '2025-06-01T09:00:00', ip_address: '192.168.1.35', location: 'Bangalore, India', device_info: 'Windows 11 / Chrome', files_accessed: 5, failed_login_attempts: 0, download_count: 0, download_size_mb: 0, is_new_device: false },
    { user_id: 3, login_time: '2025-06-12T09:00:00', ip_address: '192.168.1.35', location: 'Bangalore, India', device_info: 'Windows 11 / Chrome', files_accessed: 10, failed_login_attempts: 0, download_count: 1, download_size_mb: 3, is_new_device: false },
    { user_id: 4, login_time: '2025-06-01T10:00:00', ip_address: '192.168.1.48', location: 'Pune, India', device_info: 'Windows 11 / Chrome', files_accessed: 22, failed_login_attempts: 0, download_count: 3, download_size_mb: 25, is_new_device: false },
    { user_id: 4, login_time: '2025-06-13T01:15:00', ip_address: '78.45.12.89', location: 'Beijing, China', device_info: 'Android / Chrome Mobile', files_accessed: 80, failed_login_attempts: 5, download_count: 40, download_size_mb: 350, is_new_device: true },
    { user_id: 5, login_time: '2025-06-01T08:30:00', ip_address: '192.168.1.55', location: 'Hyderabad, India', device_info: 'Ubuntu / Firefox', files_accessed: 20, failed_login_attempts: 0, download_count: 2, download_size_mb: 10, is_new_device: false },
    { user_id: 5, login_time: '2025-06-14T09:15:00', ip_address: '192.168.1.55', location: 'Hyderabad, India', device_info: 'Ubuntu / Firefox', files_accessed: 28, failed_login_attempts: 0, download_count: 1, download_size_mb: 6, is_new_device: false },
    { user_id: 6, login_time: '2025-06-01T09:30:00', ip_address: '192.168.1.62', location: 'Chennai, India', device_info: 'Windows 10 / Edge', files_accessed: 10, failed_login_attempts: 0, download_count: 1, download_size_mb: 4, is_new_device: false },
    { user_id: 6, login_time: '2025-06-15T03:00:00', ip_address: '185.220.101.45', location: 'Russia', device_info: 'iPhone / Safari', files_accessed: 70, failed_login_attempts: 4, download_count: 35, download_size_mb: 280, is_new_device: true },
    { user_id: 7, login_time: '2025-06-01T09:00:00', ip_address: '192.168.1.70', location: 'Kolkata, India', device_info: 'macOS / Chrome', files_accessed: 6, failed_login_attempts: 0, download_count: 0, download_size_mb: 0, is_new_device: false },
    { user_id: 8, login_time: '2025-06-01T10:30:00', ip_address: '192.168.1.78', location: 'Ahmedabad, India', device_info: 'Windows 11 / Chrome', files_accessed: 30, failed_login_attempts: 0, download_count: 2, download_size_mb: 18, is_new_device: false },
    { user_id: 8, login_time: '2025-06-17T22:00:00', ip_address: '91.219.237.90', location: 'Netherlands', device_info: 'Windows 11 / Tor Browser', files_accessed: 90, failed_login_attempts: 6, download_count: 50, download_size_mb: 500, is_new_device: true },
  ];

  const data = { users, activities: [], alerts: [], reports: [], nextId: { activity: 1, alert: 1, report: 1 } };

  rawActivities.forEach((a) => {
    processNewActivity(data, a, false);
  });

  trainMLModel(data);
  saveData(data);
  return data;
}

function getRiskLevel(score) {
  if (score <= 30) return 'Low';
  if (score <= 70) return 'Medium';
  return 'High';
}

function isOfficeHours(loginTime) {
  const h = new Date(loginTime).getHours();
  return h >= CONFIG.OFFICE_HOUR_START && h < CONFIG.OFFICE_HOUR_END;
}

function getUserHistory(data, userId) {
  const acts = data.activities.filter((a) => a.user_id === userId);
  return {
    known_locations: [...new Set(acts.map((a) => a.location).filter(Boolean))],
    known_devices: [...new Set(acts.map((a) => a.device_info).filter(Boolean))],
  };
}

function calculateRiskScore(activity, history) {
  let score = 0;
  const factors = [];

  if (activity.is_off_hours) {
    score += 20;
    factors.push('Login outside office hours');
  }

  const files = activity.files_accessed || 0;
  if (files >= CONFIG.EXCESSIVE_FILE_ACCESS) {
    score += 25;
    factors.push(`Excessive file access (${files} files)`);
  } else if (files >= CONFIG.EXCESSIVE_FILE_ACCESS * 0.6) {
    score += 12;
    factors.push(`Elevated file access (${files} files)`);
  }

  const failed = activity.failed_login_attempts || 0;
  if (failed >= CONFIG.FAILED_LOGIN_THRESHOLD) {
    score += 25;
    factors.push(`Multiple failed logins (${failed})`);
  } else if (failed >= 1) {
    score += 10;
    factors.push(`Failed login attempts (${failed})`);
  }

  if (activity.is_new_device) {
    score += 15;
    factors.push('New device access');
  }

  if (history && activity.location && history.known_locations.length && !history.known_locations.includes(activity.location)) {
    score += 20;
    factors.push(`Unusual location (${activity.location})`);
  }

  const downloads = activity.download_count || 0;
  if (downloads >= CONFIG.EXCESSIVE_DOWNLOADS) {
    score += 20;
    factors.push(`Excessive downloads (${downloads})`);
  } else if (downloads >= CONFIG.EXCESSIVE_DOWNLOADS * 0.5) {
    score += 10;
    factors.push(`Elevated downloads (${downloads})`);
  }

  const sizeMb = activity.download_size_mb || 0;
  if (sizeMb >= CONFIG.LARGE_DOWNLOAD_MB) {
    score += 15;
    factors.push(`Large download volume (${sizeMb.toFixed(1)} MB)`);
  }

  const ml = activity.anomaly_score || 0;
  if (ml > 0.7) {
    score += 15;
    factors.push(`ML anomaly detected (score: ${ml.toFixed(2)})`);
  } else if (ml > 0.4) {
    score += 8;
    factors.push(`ML elevated anomaly (score: ${ml.toFixed(2)})`);
  }

  score = Math.min(score, 100);
  return { score, level: getRiskLevel(score), factors };
}

function computeAnomalyScores(activities) {
  if (activities.length < 3) return activities.map(() => 0);

  const features = activities.map((a) => [
    a.files_accessed || 0,
    a.failed_login_attempts || 0,
    a.download_count || 0,
    a.download_size_mb || 0,
    a.is_off_hours ? 1 : 0,
    a.is_new_device ? 1 : 0,
  ]);

  const cols = features[0].length;
  const means = Array(cols).fill(0);
  const stds = Array(cols).fill(0);

  for (let c = 0; c < cols; c++) {
    const vals = features.map((f) => f[c]);
    means[c] = vals.reduce((s, v) => s + v, 0) / vals.length;
    const variance = vals.reduce((s, v) => s + (v - means[c]) ** 2, 0) / vals.length;
    stds[c] = Math.sqrt(variance) || 1;
  }

  return features.map((f) => {
    const zScores = f.map((v, c) => Math.abs((v - means[c]) / stds[c]));
    const avgZ = zScores.reduce((s, z) => s + z, 0) / zScores.length;
    return Math.min(avgZ / 3, 1);
  });
}

function trainMLModel(data) {
  const scores = computeAnomalyScores(data.activities);
  data.activities.forEach((a, i) => {
    a.anomaly_score = scores[i];
    const history = getUserHistory(data, a.user_id);
    const prior = data.activities.filter((x) => x.user_id === a.user_id && x.id !== a.id);
    history.known_locations = [...new Set(prior.map((x) => x.location).filter(Boolean))];
    const { score, level } = calculateRiskScore(a, history);
    a.risk_score = score;
    a.risk_level = level;
  });
  updateAllUserRisk(data);
}

function updateAllUserRisk(data) {
  data.users.filter((u) => u.role === 'user').forEach((user) => {
    const acts = data.activities.filter((a) => a.user_id === user.id);
    if (acts.length) {
      user.risk_score = acts.reduce((s, a) => s + a.risk_score, 0) / acts.length;
      user.risk_level = getRiskLevel(user.risk_score);
    }
  });
}

function generateAlerts(data, activity, user, factors) {
  const rules = [
    { type: 'suspicious_login', title: 'Suspicious Login', test: (f) => f.some((x) => /office hours|unusual location|new device/i.test(x)) },
    { type: 'excessive_downloads', title: 'Excessive Downloads', test: (f) => f.some((x) => /download/i.test(x)) },
    { type: 'failed_logins', title: 'Multiple Failed Logins', test: (f) => f.some((x) => /failed login/i.test(x)) },
    { type: 'unusual_activity', title: 'Unusual Activity Pattern', test: (f) => f.some((x) => /ml anomaly|file access/i.test(x)) },
  ];

  rules.forEach((rule) => {
    if (rule.test(factors)) {
      data.alerts.unshift({
        id: data.nextId.alert++,
        user_id: user.id,
        activity_id: activity.id,
        alert_type: rule.type,
        severity: activity.risk_level === 'High' ? 'High' : activity.risk_level === 'Medium' ? 'Medium' : 'Low',
        title: `${rule.title}: ${user.username}`,
        description: factors.join('; '),
        is_resolved: false,
        created_at: new Date().toISOString(),
      });
    }
  });
}

function processNewActivity(data, input, save = true) {
  const user = data.users.find((u) => u.id === input.user_id);
  if (!user) return null;

  const history = getUserHistory(data, input.user_id);
  const isNewDevice = input.is_new_device ?? (history.known_devices.length > 0 && !history.known_devices.includes(input.device_info));
  const isOffHours = input.is_off_hours ?? !isOfficeHours(input.login_time);

  const activity = {
    id: data.nextId.activity++,
    user_id: input.user_id,
    login_time: input.login_time || new Date().toISOString(),
    ip_address: input.ip_address || '',
    location: input.location || '',
    device_info: input.device_info || '',
    files_accessed: input.files_accessed || 0,
    failed_login_attempts: input.failed_login_attempts || 0,
    download_count: input.download_count || 0,
    download_size_mb: input.download_size_mb || 0,
    is_new_device: isNewDevice,
    is_off_hours: isOffHours,
    anomaly_score: 0,
    risk_score: 0,
    risk_level: 'Low',
  };

  activity.anomaly_score = computeAnomalyScores([...data.activities, activity]).pop();
  const { score, level, factors } = calculateRiskScore(activity, history);
  activity.risk_score = score;
  activity.risk_level = level;

  data.activities.unshift(activity);

  if (level !== 'Low' || factors.length) {
    generateAlerts(data, activity, user, factors);
  }

  updateAllUserRisk(data);
  if (save) saveData(data);
  return activity;
}

function getUserById(data, id) {
  return data.users.find((u) => u.id === id);
}

function getUsername(data, id) {
  const u = getUserById(data, id);
  return u ? u.username : 'N/A';
}

/* Auth */
function isLoggedIn() {
  return sessionStorage.getItem('sentinel_logged_in') === 'true';
}

function login(username, password) {
  if (username === CONFIG.ADMIN_USER && password === CONFIG.ADMIN_PASS) {
    sessionStorage.setItem('sentinel_logged_in', 'true');
    sessionStorage.setItem('sentinel_username', username);
    return true;
  }
  return false;
}

function logout() {
  sessionStorage.removeItem('sentinel_logged_in');
  sessionStorage.removeItem('sentinel_username');
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function formatDate(iso) {
  if (!iso) return 'N/A';
  const d = new Date(iso);
  return d.toLocaleString('en-IN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function resetDatabase() {
  localStorage.removeItem(STORAGE_KEY);
  seedDatabase();
}
