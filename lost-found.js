function submitLostItem(e) {
    e.preventDefault();

    const reader = new FileReader();
    const file = document.getElementById("imageInput").files[0];

    reader.onload = function () {
        const lostItem = {
            name: itemName.value,
            date: missingDate.value,
            venue: venue.value,
            desc: description.value,
            image: reader.result || ""
        };

        let items = JSON.parse(localStorage.getItem("lostItems")) || [];
        items.push(lostItem);
        localStorage.setItem("lostItems", JSON.stringify(items));

        alert("Lost item reported successfully");
        window.location.href = "lost-found.html";
    };

    if (file) reader.readAsDataURL(file);
    else reader.onload();
}

function loadLostItems() {
    const items = JSON.parse(localStorage.getItem("lostItems")) || [];
    const grid = document.getElementById("itemsGrid");

    if (items.length === 0) {
        grid.innerHTML = "<p style='text-align:center'>No lost items reported yet.</p>";
        return;
    }

    grid.innerHTML = items.map(item => `
    <div class="item-card">
      ${item.image ? `<img src="${item.image}">` : ""}
      <h3>${item.name}</h3>
      <p><b>Date:</b> ${item.date}</p>
      <p><b>Venue:</b> ${item.venue}</p>
      <p>${item.desc}</p>
    </div>
  `).join("");
}
let selectedOwner = null;

// MODIFY loadLostItems()
function loadLostItems() {
    const items = JSON.parse(localStorage.getItem("lostItems")) || [];
    const grid = document.getElementById("itemsGrid");

    grid.innerHTML = items.map((item, index) => `
    <div class="item-card">
      ${item.image ? `<img src="${item.image}">` : ""}
      <h3>${item.itemName}</h3>
      <p><b>Lost By:</b> ${item.studentName}</p>
      <p><b>Room:</b> ${item.roomNo}</p>
      <p><b>Date:</b> ${item.date}</p>
      <p><b>Venue:</b> ${item.venue}</p>

      <button onclick="openModal(${index})">📨 I Found This Item</button>
    </div>
  `).join("");
}

// OPEN MODAL
function openModal(index) {
    const items = JSON.parse(localStorage.getItem("lostItems"));
    selectedOwner = items[index];
    document.getElementById("messageModal").style.display = "flex";
}

// CLOSE MODAL
function closeModal() {
    document.getElementById("messageModal").style.display = "none";
    finderMessage.value = "";
}

// SEND MESSAGE
function sendMessage() {
    const message = finderMessage.value;
    if (!message) {
        alert("Please enter a message");
        return;
    }

    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push({
        to: selectedOwner.phoneNo,
        message: message,
        item: selectedOwner.itemName,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("messages", JSON.stringify(messages));

    alert("✅ Message sent to the owner!");
    closeModal();
}
