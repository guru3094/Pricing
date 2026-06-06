# Resin Frame Pricer — Next.js on Vercel

## Architecture

```
Browser
  └── page.jsx (React UI)
        └── POST /api/price          ← api-gateway (validates input)
              └── POST /api/pricing  ← pricing-service (orchestrates)
                    ├── POST /api/frame-cost       ← frame-service
                    └── POST /api/resin-calculate  ← resin-service
```

All services are Next.js App Router serverless functions — no separate servers.

---

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## Deploy to Vercel via GitHub

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/resin-pricing.git
git push -u origin main
```

### Step 2 — Connect to Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repo
3. Framework: Next.js (auto-detected)
4. Click Deploy

### Step 3 — Set Environment Variable on Vercel
In Vercel dashboard → Settings → Environment Variables:
```
NEXT_PUBLIC_BASE_URL = https://your-vercel-app.vercel.app
```
This tells the API routes how to call each other in production.

---

## API

### POST /api/price

**Request:**
```json
{
  "hasFrame":  true,
  "shape":     "rectangle",
  "length":    12,
  "breadth":   9,
  "thickness": 25
}
```

**Response:**
```json
{
  "totalCost": 3445.95
}
```

### Shape rules
| Shape     | length        | breadth      | thickness |
|-----------|---------------|--------------|-----------|
| round     | diameter (in) | not required | mm        |
| rectangle | length (in)   | breadth (in) | mm        |
| square    | side (in)     | not required | mm        |

---

## Pricing Logic

| Step | Formula |
|------|---------|
| Frame cost | Closest size match from hardcoded table |
| Resin (ml) | Volume (cm³) × shape wastage factor |
| Resin (g)  | ml × 1.1 g/ml |
| Resin cost | grams × ₹0.56 × 2.5 |
| Making cost | (frame + resin) × 10% |
| **Total** | frame + resin + making |
