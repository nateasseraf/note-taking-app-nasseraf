const authSection = document.getElementById("authSection");
const appSection = document.getElementById("appSection");
const notesList = document.getElementById("notesList");

const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const saveNoteBtn = document.getElementById("saveNoteBtn");

async function checkAuth() {
    const res = await fetch("/api/auth/me");
    const data = await res.json();

    if (data.user) {
        authSection.style.display = "none";
        appSection.style.display = "block";
        loadNotes();
    } else {
        authSection.style.display = "block";
        appSection.style.display = "none";
    }
}

registerBtn.onclick = async () => {
    await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: document.getElementById("regEmail").value,
            password: document.getElementById("regPassword").value
        })
    });

    checkAuth();
};

loginBtn.onclick = async () => {
    await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        })
    });

    checkAuth();
};

logoutBtn.onclick = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    checkAuth();
};

saveNoteBtn.onclick = async () => {
    const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: document.getElementById("noteTitle").value,
            content: document.getElementById("noteContent").value
        })
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message);
        return;
    }

    loadNotes();

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
};

async function loadNotes() {
    const res = await fetch("/api/notes");
    const data = await res.json();

    notesList.innerHTML = "";

    data.notes.forEach(note => {
        const div = document.createElement("div");

        div.className = "note";
        div.innerHTML = `
      <h4>${note.title}</h4>
      <p>${note.content}</p>
      <button class="danger" onclick="deleteNote('${note._id}')">Delete</button>
    `;

        notesList.appendChild(div);
    });
}
async function deleteNote(id) {
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    loadNotes();
}

checkAuth();