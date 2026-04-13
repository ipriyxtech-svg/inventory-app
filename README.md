# 🚀 Supply Chain Pro

A full-stack **Inventory & Order Management System** built with **Next.js + MongoDB**.

---

## 🔥 Features

### 👤 Authentication
- Register / Login system
- JWT based authentication
- Role system (Admin / User)

### 📦 Products
- Add products
- Delete products
- Quantity tracking

### 🧾 Orders
- Create orders
- Update status (pending → shipped → delivered)
- Delete orders (Admin only)

### 🛠 Admin Panel
- View all users
- Make user → Admin

### 📊 Analytics
- Product quantity chart using Recharts

### ⚡ Performance
- Optimized API calls
- No unnecessary refresh
- Instant UI updates

---

## 🧱 Tech Stack

- **Frontend:** Next.js 16 (App Router), Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB Atlas
- **Auth:** JWT + bcrypt
- **Charts:** Recharts

---

## 📁 Folder Structure
app/
├── api/
│ ├── auth/
│ ├── products/
│ ├── orders/
│ └── admin/
├── dashboard/
├── login/
├── register/
├── admin/
└── tracking/

lib/
└── db.ts

models/
├── User.ts
├── Product.ts
└── Order.ts


---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repo

```bash
git clone https://github.com/your-username/inventory-app.git
cd inventory-app
2️⃣ Install Dependencies
npm install
3️⃣ Environment Variables

Create .env.local

MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
4️⃣ Run Project
npm run dev

👉 Open:

http://localhost:3000
🔐 Admin Access

👉 Make user admin manually:

MongoDB → users collection:

{
  "role": "admin"
}
🧪 API Endpoints
Auth
POST /api/auth/register
POST /api/auth/login
Products
GET /api/products
POST /api/products
DELETE /api/products
Orders
GET /api/orders
POST /api/orders
PUT /api/orders
DELETE /api/orders
Admin
GET /api/admin/users
PUT /api/admin/users
💳 Upcoming Features
Razorpay Integration 💳
Real-time updates (WebSockets) ⚡
Tracking UI 📍
Email verification ✉️
👨‍💻 Author

Priyanshu Rai

⭐ Support

If you like this project:

👉 Star ⭐ the repo
👉 Share 🚀


---

# 🔥 BONUS (GitHub upload command)

```bash
git add .
git commit -m "Added README"
git push
🚀 NEXT (bol bhai)

👉 Live deploy (Vercel)
👉 Domain connect
👉 Resume project ready

Main tera project job-ready level tak le jaunga 😎

ab batao github pe puri file me se sab uplaod kar sakta hu koi api mangi db ka ya kuch hide karna padega

Bhai bahut important question poocha hai 👌 — yahi difference hota hai beginner vs pro dev me 🔥

👉 Short answer:
❌ sab kuch upload mat kar
✅ sensitive cheeze hide karni padti hain

🚨 KYA KABHI UPLOAD NAHI KARNA
❌ 1. .env.local (MOST IMPORTANT)

Isme hota hai:

MONGODB_URI=...
JWT_SECRET=...

👉 Agar ye upload kar diya:

koi bhi tera DB access kar lega 😱
pura data delete bhi kar sakta hai
✅ SOLUTION (PRO WAY)
👉 1. .gitignore me add karo

Check kar:

.gitignore

Isme ye hona chahiye:

node_modules
.env
.env.local
.env.*.local
.next

👉 agar nahi hai → add kar

👉 2. .env.example banao (BEST PRACTICE)
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret

👉 ye GitHub pe upload karo
👉 original .env.local hidden rahega

⚠️ 2. Database data upload nahi hota

👉 MongoDB Atlas alag hai
👉 GitHub me sirf code jaata hai

✔ safe hai

⚠️ 3. API routes safe hain?

👉 haan, kyuki:

secrets .env me hain
code public ho sakta hai
🔐 EXTRA SECURITY (PRO LEVEL)
👉 JWT secret strong rakho
JWT_SECRET=ksjdhfksjdhf9834y9834y98
👉 MongoDB Atlas me:
Network access → IP restrict karo (optional)
Database user strong password
🚀 FINAL CHECKLIST
Item	Upload?
app/ folder	✅
models/	✅
lib/	✅
README.md	✅
.env.local	❌
node_modules	❌
.next	❌
💥 FINAL COMMAND
git add .
git commit -m "Initial commit"
git push origin main
🔥 PRO TIP (IMPORTANT)

👉 Agar galti se .env upload ho gaya:

git rm --cached .env.local
🚀 NEXT STEP

Bol bhai:

👉 Vercel pe deploy karna hai?
👉 Live link banana hai?
👉 Resume project banana hai?

Main tujhe full production level pe le jaunga 😎

Bhai screenshot dekh ke bol raha hoon 👇
👉 Tu almost ready hai GitHub push ke liye ✅

Ab main tujhe final safe setup + push steps simple language me batata hoon (no confusion)

✅ STEP 1: CHECK .gitignore

👉 tu already .gitignore file me hai 👍
Open karke confirm kar isme ye ho:

node_modules
.next
.env
.env.local
.env.*.local

👉 agar missing ho → add kar de

🔐 STEP 2: .env.local CHECK

👉 dekh:

inventory-app/

👉 usme .env.local file hogi (hidden)

❌ isko upload nahi karna

👉 Git automatically ignore karega (agar .gitignore sahi hai)

📄 STEP 3: .env.example banao (IMPORTANT)

👉 root me new file bana:

.env.example

👉 isme likh:

MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
🚀 STEP 4: FINAL PUSH

Terminal me:

git add .
git commit -m "Initial commit - Supply Chain Pro"
git push origin main
🔍 STEP 5: GITHUB VERIFY

GitHub pe jaake check:

✅ hona chahiye:
app/
models/
lib/
README.md
package.json
❌ nahi hona chahiye:
.env.local
node_modules
.next
⚠️ AGAR GALTI SE .env UPLOAD HO GAYA

👉 turant run kar:

git rm --cached .env.local
git commit -m "Removed env"
git push
💥 FINAL VERDICT

👉 tera project GitHub ready hai 🔥
👉 koi API key leak nahi hogi (agar .env ignore h