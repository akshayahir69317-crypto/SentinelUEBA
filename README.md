# SentinelUEBA Website

Static website version — **no Python, no server, no installation required**.

## Open the website

**Option 1 — Double-click (easiest)**

Open this file in your browser:

```
website/index.html
```

**Option 2 — From File Explorer**

Navigate to `C:\Users\Dhila akshay\Projects\SentinelUEBA\website\` and double-click `index.html`.

## Login

- **Username:** `admin`
- **Password:** `admin123`

## Pages

| Page | File |
|------|------|
| Login | `index.html` |
| Dashboard | `dashboard.html` |
| Activities | `activities.html` |
| Alerts | `alerts.html` |
| Users | `users.html` |
| Analytics | `analytics.html` |
| Reports | `reports.html` |

## Features (all in browser)

- UEBA risk scoring engine (JavaScript)
- ML anomaly detection (statistical model)
- Sample insider-threat data pre-loaded
- Chart.js analytics dashboards
- PDF report export (jsPDF)
- Data saved in browser localStorage

## Reset demo data

Open browser DevTools → Console → run:

```javascript
localStorage.removeItem('sentinel_ueba_data'); location.reload();
```

## Flask app vs website

| | Website (`website/`) | Flask app (root) |
|--|---------------------|------------------|
| Requires Python | No | Yes |
| Requires server | No | Yes (`python run.py`) |
| Opens in browser | Double-click HTML | http://localhost:5000 |

Use the **website** folder for hackathon demos when you just need to open it in a browser.
