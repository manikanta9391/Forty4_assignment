# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


User Management Frontend

This is the React.js frontend for the User Management System. It works with the backend to provide dashboard, user creation, view, edit, and delete functionality. It uses React Router, Axios, React Icons, and React Toastify.

---

Setup

1. Clone the repository:
git clone https://github.com/manikanta9391/Forty4_assignment.git
cd Frontend

2. Install dependencies:
npm install

3. Start the development server:
npm run dev

4. Open your browser at:
http://localhost:5173

---

Project Structure

Frontend/
│
├─ Components/
│   ├─ Navbar.js            # Top navigation bar with links
│   ├─ Sidebar.js           # Sidebar showing total users with polling
│
├─ Pages/
│   ├─ Home.js              # Dashboard with list of users
│   ├─ RegistrationForm.js  # Form to create new users
│   ├─ UserById.js          # View/Edit/Delete single user
│
├─ App.js                   # Main component with routes
├─ index.css                # Global styles
├─ package.json
└─ README.md

---

Components & Pages Explanation

1. Navbar.js

- Top navigation bar for the application.
- Uses React Icons (FaUsersGear) for logo.
- Contains links using react-router-dom <Link> for:
  - Dashboard (/)
  - Create New User (/registartion)
- CSS handles hover effects for links.

2. Sidebar.js

- Displays total users in the system.
- Uses useState to store totalUsers.
- Fetches user data from backend using Axios:
  const response = await axios.get("http://localhost:5000/user/getAllUsers");
  setTotalUsers(response.data.users.length || 0);
- Uses setInterval to poll backend every 2 seconds for updated user count.
- Displays a user icon with React Icon FaUserFriends.

3. Home.js

- Dashboard page showing all users in card format.
- Uses useEffect to fetch users on component mount.
- Axios fetch request:
  const response = await axios.get("http://localhost:5000/user/getAllUsers");
- Displays loader using ClipLoader while fetching data.
- Each user card contains:
  - Avatar (first letter of name)
  - Name
  - Email
  - View Details button linking to /user/:id

4. RegistrationForm.js

- Form for adding new users.
- Uses useState to manage formData object.
- Handles input changes via handleChange:
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };
- Submits data to backend via Axios POST:
  const response = await axios.post("http://localhost:5000/user/createNewUser", formData);
- Shows toast notification for success/error.
- Clears form fields on successful submission.
- Form fields: Name, Email, Phone, Company, Address (Street, City, Zipcode), Geo (Latitude, Longitude)

5. UserById.js (UserForm)

- Displays individual user data for view/edit/delete.
- Uses useParams to get id from URL.
- Fetches user data via Axios GET:
  const response = await axios.get(`http://localhost:5000/user/userById/${id}`);
- Edit functionality:
  - isEditing state toggles input fields.
  - Clicking Edit enables inputs.
  - Clicking Save sends PUT request to backend to update user.
- Delete functionality:
  - Sends DELETE request to backend.
  - On success, navigates back to dashboard using useNavigate.

Flow:
1. Component mounts → fetch user data → populate form fields.
2. User clicks Edit → isEditing=true → inputs enabled.
3. User updates form → handleChange updates state.
4. Click Save → PUT request → toast success → disable editing.
5. Click Delete → DELETE request → toast success → redirect to /.

6. App.js

- Main app file with React Router v6 setup:
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/registartion" element={<RegistrationForm />} />
    <Route path="/user/:id" element={<UserById />} />
  </Routes>
- Wraps Navbar and Sidebar for all pages.
- Handles layout for dashboard and user details.

---

Features

- Dashboard showing all users.
- Polling every 2 seconds in sidebar for total users.
- Create new users with validation.
- View/edit/delete individual users.
- Toast notifications for success/error messages.
- Fully responsive UI with flexbox.
- React Icons used for visual enhancements.

---

Notes

- Make sure backend is running at http://localhost:5000.
- All Axios requests are hardcoded to backend endpoints; update base URL if backend changes.
- Input fields are disabled unless Edit is clicked.
- Delete operation navigates automatically after 1 second.
- CSS handles hover effects, cards, buttons, forms, and layout.
- Polling interval in Sidebar is 2000ms (2 seconds) to keep data updated.

---

Dependencies

- react-router-dom
- axios
- react-icons
- react-toastify
- react-spinners
