// ============================================================
// api.js - Shared API config used by all frontend pages
// Backend runs on: http://localhost:8080
// ============================================================

const API_BASE = "http://localhost:8080/api";

// ---- Card API ----
const CardAPI = {
    getAll:   ()         => fetch(`${API_BASE}/cards`).then(r => r.json()),
    getById:  (id)       => fetch(`${API_BASE}/cards/${id}`).then(r => r.json()),
    add:      (card)     => fetch(`${API_BASE}/cards`,       { method: "POST",   headers: {"Content-Type":"application/json"}, body: JSON.stringify(card) }).then(r => r.json()),
    update:   (id, card) => fetch(`${API_BASE}/cards/${id}`, { method: "PUT",    headers: {"Content-Type":"application/json"}, body: JSON.stringify(card) }).then(r => r.json()),
    delete:   (id)       => fetch(`${API_BASE}/cards/${id}`, { method: "DELETE" }).then(r => r.json())
};

// ---- Payment API ----
const PaymentAPI = {
    process:   (data) => fetch(`${API_BASE}/payment/process`,  { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(data) }).then(r => r.json()),
    history:   ()     => fetch(`${API_BASE}/payment/history`).then(r => r.json()),
    newOrderId:()     => fetch(`${API_BASE}/payment/order-id`).then(r => r.json())
};

// ---- Shared Utilities ----
function showAlert(msg, type = "success") {
    const div = document.createElement("div");
    div.className = `alert alert-${type} alert-dismissible fade show`;
    div.innerHTML = `${msg} <button type="button" class="btn-close" data-bs-dismiss="alert"></button>`;
    document.getElementById("alertBox")?.prepend(div);
    setTimeout(() => div.remove(), 4000);
}

function formatCurrency(amount) {
    return "$" + parseFloat(amount).toFixed(2);
}

function maskCard(number) {
    if (!number) return "**** **** **** ****";
    const clean = number.replace(/\s/g, "");
    return "**** **** **** " + clean.slice(-4);
}

function getCardBadgeClass(type) {
    return { VISA: "badge-visa", MASTERCARD: "badge-mc", AMEX: "badge-amex" }[type] || "bg-secondary";
}

function getCardColorClass(type) {
    return { VISA: "card-visa", MASTERCARD: "card-mc", AMEX: "card-amex" }[type] || "card-visa";
}
