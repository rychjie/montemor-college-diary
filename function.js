 let entries = JSON.parse(localStorage.getItem("diary")) || [];
let editIndex = null;

function saveData() {
  localStorage.setItem("diary", JSON.stringify(entries));
  renderEntries();
}

function addEntry() {
  const date = document.getElementById("dateInput").value;
  const note = document.getElementById("noteInput").value;

  if (!date || !note) return alert("Please fill all fields!");

  entries.push({ date, note });
  saveData();

  document.getElementById("dateInput").value = "";
  document.getElementById("noteInput").value = "";
}

function renderEntries() {
  const list = document.getElementById("entryList");
  list.innerHTML = "";

  entries.forEach((entry, index) => {
    list.innerHTML += `
      <div class="card">
        <div class="date">${entry.date}</div>
        <p>${entry.note}</p>

        <div class="actions">
          <button onclick="editEntry(${index})">Edit</button>
          <button onclick="deleteEntry(${index})">Delete</button>
        </div>
      </div>
    `;
  });
}

function deleteEntry(index) {
  entries.splice(index, 1);
  saveData();
}

function editEntry(index) {
  document.getElementById("dateInput").value = entries[index].date;
  document.getElementById("noteInput").value = entries[index].note;

  editIndex = index;

  document.querySelector("button[onclick='addEntry()']").classList.add("hidden");
  document.getElementById("updateBtn").classList.remove("hidden");
}

function updateEntry() {
  const date = document.getElementById("dateInput").value;
  const note = document.getElementById("noteInput").value;

  entries[editIndex] = { date, note };

  editIndex = null;

  document.getElementById("dateInput").value = "";
  document.getElementById("noteInput").value = "";

  document.querySelector("button[onclick='addEntry()']").classList.remove("hidden");
  document.getElementById("updateBtn").classList.add("hidden");

  saveData();
}

renderEntries();