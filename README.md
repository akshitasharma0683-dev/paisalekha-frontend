<p align="center">
  <img src="https://github.com/akshitasharma0683-dev/paisalekha-frontend/blob/main/src/assets/paisalekha-logo.svg" alt="PaisaLekha logo" width="90" />
  
</p>

<h1 align="center">PaisaLekha: Frontend</h1>

<p align="center">
  The React interface for PaisaLekha, a personal finance app.<br/>
  Record income and expenses, organise spending by category, and see your balance at a glance.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" />
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
</p>

<p align="center">
  <a href="LIVE_DEMO_LINK"><b>▶ Live demo</b></a> ·
  <a href="https://github.com/akshitasharma0683-dev/paisalekha">Backend repo</a>
</p>

<p align="center">
  <img src="https://github.com/akshitasharma0683-dev/paisalekha-frontend/blob/main/docs/screenshots/dashboard.PNG" alt="PaisaLekha dashboard" width="900" />
</p>

---

## ✨ What you can do

| Page | Features |
|---|---|
| **Login and Register** | Create an account and sign in with a JWT |
| **Dashboard** | Total balance, total income, total expenses, category count and the latest expenses |
| **Income** | Add, edit and delete income, with a running total and transaction count |
| **Expenses** | Add, edit and delete expenses with category, amount, payment method, description and date |
| **Categories** | Choose from your categories, or create a new one without leaving the expense form |
| **Responsive** | Fixed sidebar on desktop, collapsible menu with an overlay on mobile |

---

## 🖼️ Screenshots

| Income | Expenses |
|---|---|
| <img src="https://github.com/akshitasharma0683-dev/paisalekha-frontend/blob/main/docs/screenshots/income.PNG" alt="Income page" /> | <img src="[screenshots](https://raw.githubusercontent.com/akshitasharma0683-dev/paisalekha-frontend/main/docs/screenshots/expense.PNG)" alt="Expenses page" /> |

---

## 🧩 How it works

```mermaid
flowchart LR
    U[Browser] --> R[React pages]
    R -->|Axios + JWT in Authorization header| API[Spring Boot REST API]
    API --> DB[(PostgreSQL)]
```

- **Routing:** React Router handles navigation. The app layout renders only when a token is present, and everything else redirects to `/login`.
- **Data:** each page loads its own data with `useEffect` and keeps it in `useState`.
- **Auth:** the JWT from login is stored in `localStorage` and sent as a Bearer token on every request. Logging out removes it.
- **Money:** amounts are formatted in rupees with `Intl.NumberFormat("en-IN")`.
- **Styling:** plain CSS3 with one stylesheet per page, no UI framework.

> The frontend only decides which pages to show. Access control is enforced by the backend, which checks the owner of every record.

### Routes

| Route | Page |
|---|---|
| `/login` | Sign in |
| `/register` | Create an account |
| `/dashboard` | Financial overview |
| `/income` | Income management |
| `/expenses` | Expense and category management |

### Backend endpoints used

| Area | Endpoints |
|---|---|
| User | `POST /user/register` · `POST /user/login` |
| Dashboard | `GET /dashboard` |
| Categories | `GET /categories` · `POST /categories` · `DELETE /categories/{id}` |
| Income | `GET /income` · `POST /income` · `PUT /income/{id}` · `DELETE /income/{id}` |
| Expenses | `GET /expenses` · `POST /expenses` · `PUT /expenses/{id}` · `DELETE /expenses/{id}` |

---

## ▶️ Run it locally

You need Node.js 18 or newer, and the [backend](https://github.com/akshitasharma0683-dev/paisalekha) running on port 8080.

```bash
git clone https://github.com/akshitasharma0683-dev/Paisalekha-frontend.git
cd Paisalekha-frontend
npm install
```

Create a `.env` file in the project root:

```
VITE_API_URL=http://localhost:8080
```

Then start it:

```bash
npm run dev
```

Open `http://localhost:5173`.

---

## ⚠️ Known limitations

- The JWT is kept in `localStorage`. That's fine for a portfolio project, but a production app would prefer an HttpOnly cookie.
- There are no frontend tests yet.
- Page state is local to each component. There is no global store.

## 🗺️ Roadmap

- [ ] Loading indicators, clearer error messages and confirmation before deleting
- [ ] Weekly and monthly spending views, with charts
- [ ] Edit and delete for categories in the UI
- [ ] Component tests
- [ ] Deployment on Vercel

---

## 👩‍💻 Author

**Akshita Sharma** · Java / Full-Stack Developer
[LinkedIn](https://www.linkedin.com/in/akshita-sharma-188773219/) · akshitasharma0683@gmail.com
