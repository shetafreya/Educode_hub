const BASE_URL = "https://generateapi.techsnack.online/api/educodehub1";
const TOKEN    = "OiZ100LNMlrAMSZK";

const HEADERS = {
  "Content-Type": "application/json",
  "Authorization": TOKEN
};

// ── SIGNUP ────────────────────────────────────────────────────
export async function signupUser({ name, email, password, cpassword }) {

  if (!name || !email || !password || !cpassword)
    return { success: false, message: "Please fill all fields" };
  if (!/^[A-Za-z\s]{2,}$/.test(name))
    return { success: false, message: "Name only letters hova joiye (min 2 chars)" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { success: false, message: "Valid email enter karo ❌" };
  if (password.length < 6)
    return { success: false, message: "Password min 6 characters joiye" };
  if (password !== cpassword)
    return { success: false, message: "Passwords do not match ❌" };

  try {
    const res = await fetch(BASE_URL, {
      method:  "POST",
      headers: HEADERS,
      body:    JSON.stringify({ name, email, password, cpassword })
    });

    const data = await res.json().catch(() => ({}));
    console.log("Signup response:", res.status, data);

    if (!res.ok)
      return { success: false, message: data?.Message || data?.message || `Error ${res.status}` };

    return { success: true, message: `Welcome ${name}! Account created ✅` };
  } catch (err) {
    console.error("Signup error:", err);
    return { success: false, message: "Network error. Check connection." };
  }
}

// ── LOGIN ─────────────────────────────────────────────────────
export async function loginUser({ name, password }) {

  if (!name?.trim() || !password?.trim())
    return { success: false, message: "Name and password required" };

  try {
    const res = await fetch(BASE_URL, {
      method:  "GET",
      headers: HEADERS
    });

    const data = await res.json().catch(() => ({}));
    console.log("Login GET response:", res.status, data);

    if (!res.ok)
      return { success: false, message: "Server error. Please try again." };

    // Response format handle
    let users = [];
    if (Array.isArray(data))             users = data;
    else if (Array.isArray(data.Data))   users = data.Data;
    else if (Array.isArray(data.data))   users = data.data;
    else if (Array.isArray(data.users))  users = data.users;
    else if (Array.isArray(data.result)) users = data.result;
    else users = Object.values(data).find(v => Array.isArray(v)) || [];

    const user = users.find(
      u => u.name?.toLowerCase() === name.trim().toLowerCase()
        && u.password === password
    );

    if (!user)
      return { success: false, message: "Invalid name or password ❌" };

    const session = {
      id:        user._id || user.id,
      name:      user.name,
      email:     user.email,
      loginTime: new Date().toISOString()
    };
    sessionStorage.setItem("edu_session", JSON.stringify(session));
    return { success: true, user: session };

  } catch (err) {
    console.error("Login error:", err);
    return { success: false, message: "Network error. Check connection." };
  }
}

export function logoutUser()     { sessionStorage.removeItem("edu_session"); }
export function getCurrentUser() { return JSON.parse(sessionStorage.getItem("edu_session") || "null"); }
export function isLoggedIn()     { return !!getCurrentUser(); }

export async function updateUser(id, updates) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method:  "PATCH",
      headers: HEADERS,
      body:    JSON.stringify(updates)
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { success: true, data } : { success: false, message: data?.message || "Update failed" };
  } catch { return { success: false, message: "Network error." }; }
}

export async function deleteUser(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method:  "DELETE",
      headers: HEADERS
    });
    return res.ok ? { success: true } : { success: false, message: "Delete failed" };
  } catch { return { success: false, message: "Network error." }; }
}