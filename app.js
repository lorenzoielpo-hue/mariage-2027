const STORAGE_KEY = "mariage-2027-pilotage";

const defaults = {
  tasks: [
    { id: 1, name: "Confirmer le traiteur", category: "Repas", date: "2027-01-15", priority: "high", done: false },
    { id: 2, name: "Envoyer les faire-part", category: "Invitations", date: "2027-02-01", priority: "medium", done: false },
    { id: 3, name: "Réserver les photobooths", category: "Animation", date: "2027-03-10", priority: "low", done: false },
    { id: 4, name: "Choisir la robe", category: "Tenues", date: "2027-01-22", priority: "medium", done: true },
    { id: 5, name: "Réserver la salle", category: "Lieu", date: "2026-12-12", priority: "high", done: true },
  ],
  expenses: [
    { id: 1, name: "Acompte salle", category: "Lieu", amount: 2800, paid: true },
    { id: 2, name: "Photographe", category: "Prestataires", amount: 1200, paid: true },
    { id: 3, name: "Tenues & accessoires", category: "Tenues", amount: 950, paid: false },
    { id: 4, name: "Traiteur", category: "Repas", amount: 4200, paid: false },
  ],
  guests: [
    { id: 1, name: "Camille Bernard", side: "Famille Jade", status: "confirmed", adults: 2 },
    { id: 2, name: "Thomas Martin", side: "Famille Lucas", status: "confirmed", adults: 2 },
    { id: 3, name: "Inès Dubois", side: "Amis Jade", status: "pending", adults: 1 },
    { id: 4, name: "Alexandre Petit", side: "Amis Lucas", status: "declined", adults: 1 },
  ],
};

let state = loadState();
let taskFilter = "all";

function loadState() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return structuredClone(defaults);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  render();
}

function formatDate(dateString) {
  if (!dateString) return "Sans date";
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short" }).format(new Date(`${dateString}T12:00:00`));
}

function formatEuro(value) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function setView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  document.getElementById(`${viewName}View`).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === viewName));
  document.getElementById("sidebar").classList.remove("open");
}

function render() {
  renderDashboard();
  renderTasks();
  renderBudget();
  renderGuests();
}

function renderDashboard() {
  const tasksDone = state.tasks.filter(task => task.done).length;
  const taskPercent = state.tasks.length ? Math.round(tasksDone / state.tasks.length * 100) : 0;
  document.getElementById("taskStat").textContent = `${tasksDone} / ${state.tasks.length}`;
  document.getElementById("taskProgress").style.width = `${taskPercent}%`;
  document.getElementById("taskTrend").textContent = `${taskPercent}%`;
  document.getElementById("taskNavCount").textContent = state.tasks.length - tasksDone;

  const totalBudget = 25000;
  const spent = state.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const budgetPercent = totalBudget ? Math.min(Math.round(spent / totalBudget * 100), 100) : 0;
  document.getElementById("budgetStat").textContent = formatEuro(spent);
  document.getElementById("budgetProgress").style.width = `${budgetPercent}%`;
  document.getElementById("budgetRemainingLabel").textContent = `${formatEuro(totalBudget - spent)} restants`;
  document.getElementById("budgetDonutValue").textContent = formatEuro(spent);

  const confirmed = state.guests.filter(guest => guest.status === "confirmed").reduce((sum, guest) => sum + Number(guest.adults), 0);
  const guestTotal = state.guests.reduce((sum, guest) => sum + Number(guest.adults), 0);
  const guestPercent = guestTotal ? Math.round(confirmed / guestTotal * 100) : 0;
  document.getElementById("guestStat").textContent = `${confirmed} / ${guestTotal}`;
  document.getElementById("guestProgress").style.width = `${guestPercent}%`;
  document.getElementById("guestConfirmedLabel").textContent = `${confirmed} confirmés`;

  const upcoming = [...state.tasks].filter(task => !task.done).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  document.getElementById("upcomingTasks").innerHTML = upcoming.length ? upcoming.map(task => `
    <div class="task-row ${task.done ? "done" : ""}">
      <button class="task-check" data-toggle-task="${task.id}" aria-label="Marquer terminée">✓</button>
      <div><span class="task-name">${escapeHtml(task.name)}</span><span class="task-meta"><span class="priority ${task.priority}"></span>${escapeHtml(task.category)}</span></div>
      <span class="task-date">${formatDate(task.date)}</span>
    </div>
  `).join("") : '<div class="task-row"><span></span><span class="task-meta">Toutes les tâches sont terminées.</span></div>';

  const categoryTotals = state.expenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
    return totals;
  }, {});
  const colors = ["var(--sage)", "var(--gold)", "var(--rose)", "#b7b7ae", "#9b9f90"];
  const entries = Object.entries(categoryTotals).slice(0, 5);
  let cursor = 0;
  const segments = entries.map(([category, amount], index) => {
    const start = cursor;
    const end = spent ? cursor + amount / spent * 100 : cursor;
    cursor = end;
    return `${colors[index]} ${start}% ${end}%`;
  });
  document.getElementById("budgetDonut").style.background = spent ? `conic-gradient(${segments.join(",")})` : "#efede7";
  document.getElementById("budgetLegend").innerHTML = entries.map(([category, amount], index) => `
    <div class="legend-row">
      <span class="legend-dot" style="background:${colors[index]}"></span>
      <span>${escapeHtml(category)}</span>
      <strong>${formatEuro(amount)}</strong>
    </div>
  `).join("");

  const weddingDate = new Date("2027-09-12T12:00:00");
  const days = Math.ceil((weddingDate - new Date()) / 86400000);
  document.getElementById("daysRemaining").textContent = Math.max(days, 0);

  document.getElementById("timeline").innerHTML = [
    ["Terminé", "Réserver la salle", true],
    ["En cours", "Prestataires & traiteur", true],
    ["À venir", "Faire-part & invités", false],
    ["À venir", "Derniers détails", false],
  ].map((step, index) => `
    <div class="timeline-step ${index === 1 ? "current" : step[2] ? "done" : ""}">
      <div class="timeline-dot">${step[2] ? "✓" : index + 1}</div>
      <strong>${step[0]}</strong>
      <span>${step[1]}</span>
    </div>
  `).join("");
}

function renderTasks() {
  const filtered = state.tasks.filter(task => taskFilter === "all" || (taskFilter === "done" ? task.done : !task.done));
  document.getElementById("taskTable").innerHTML = `
    <div class="table-row header"><span></span><span>Tâche</span><span>Catégorie</span><span>Échéance</span><span></span></div>
    ${filtered.map(task => `
      <div class="table-row ${task.done ? "done" : ""}">
        <button class="task-check" data-toggle-task="${task.id}" aria-label="Changer le statut">${task.done ? "✓" : ""}</button>
        <strong>${escapeHtml(task.name)}</strong>
        <span>${escapeHtml(task.category)}</span>
        <span><span class="status ${task.done ? "done" : "todo"}">${task.done ? "Terminée" : formatDate(task.date)}</span></span>
        <div class="row-actions"><button class="icon-action" data-delete-task="${task.id}" aria-label="Supprimer">×</button></div>
      </div>
    `).join("")}
  `;
}

function renderBudget() {
  const total = 25000;
  const spent = state.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  document.getElementById("totalBudget").textContent = formatEuro(total);
  document.getElementById("spentBudget").textContent = formatEuro(spent);
  document.getElementById("remainingBudget").textContent = formatEuro(total - spent);
  document.getElementById("expenseTable").innerHTML = `
    <div class="table-row header"><span>Dépense</span><span>Catégorie</span><span>Montant</span><span>Statut</span><span></span></div>
    ${state.expenses.map(expense => `
      <div class="table-row">
        <strong>${escapeHtml(expense.name)}</strong>
        <span class="category-chip">${escapeHtml(expense.category)}</span>
        <strong>${formatEuro(expense.amount)}</strong>
        <span class="status ${expense.paid ? "done" : "todo"}">${expense.paid ? "Payée" : "À payer"}</span>
        <div class="row-actions"><button class="icon-action" data-delete-expense="${expense.id}" aria-label="Supprimer">×</button></div>
      </div>
    `).join("")}
  `;
}

function renderGuests() {
  const counts = {
    confirmed: state.guests.filter(guest => guest.status === "confirmed").reduce((sum, guest) => sum + Number(guest.adults), 0),
    pending: state.guests.filter(guest => guest.status === "pending").reduce((sum, guest) => sum + Number(guest.adults), 0),
    declined: state.guests.filter(guest => guest.status === "declined").reduce((sum, guest) => sum + Number(guest.adults), 0),
  };
  document.getElementById("confirmedGuests").textContent = counts.confirmed;
  document.getElementById("pendingGuests").textContent = counts.pending;
  document.getElementById("declinedGuests").textContent = counts.declined;
  document.getElementById("guestTable").innerHTML = `
    <div class="table-row header"><span>Invité</span><span>Famille</span><span>Places</span><span>Réponse</span><span></span></div>
    ${state.guests.map(guest => `
      <div class="table-row">
        <strong>${escapeHtml(guest.name)}</strong>
        <span>${escapeHtml(guest.side)}</span>
        <span>${guest.adults}</span>
        <span class="guest-status ${guest.status}">${guest.status === "confirmed" ? "Confirmé" : guest.status === "pending" ? "En attente" : "Décliné"}</span>
        <div class="row-actions"><button class="icon-action" data-delete-guest="${guest.id}" aria-label="Supprimer">×</button></div>
      </div>
    `).join("")}
  `;
}

function openModal(title, fields, onSubmit) {
  const backdrop = document.getElementById("modalBackdrop");
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalForm").innerHTML = `
    <div class="form-grid">${fields}</div>
    <div class="form-actions">
      <button type="button" class="secondary-button" id="cancelModal">Annuler</button>
      <button type="submit" class="primary-button">Enregistrer</button>
    </div>
  `;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.getElementById("cancelModal").addEventListener("click", closeModal);
  document.getElementById("modalForm").onsubmit = event => {
    event.preventDefault();
    onSubmit(new FormData(event.currentTarget));
  };
  backdrop.querySelector("input")?.focus();
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden", "true");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function openTaskModal() {
  openModal("Nouvelle tâche", `
    <div class="field"><label for="taskName">Nom de la tâche</label><input id="taskName" name="name" required /></div>
    <div class="field"><label for="taskCategory">Catégorie</label><select id="taskCategory" name="category"><option>Lieu</option><option>Repas</option><option>Invitations</option><option>Tenues</option><option>Prestataires</option><option>Animation</option></select></div>
    <div class="field"><label for="taskDate">Échéance</label><input id="taskDate" name="date" type="date" /></div>
    <div class="field"><label for="taskPriority">Priorité</label><select id="taskPriority" name="priority"><option value="high">Élevée</option><option value="medium" selected>Moyenne</option><option value="low">Faible</option></select></div>
  `, form => {
    state.tasks.push({ id: Date.now(), name: form.get("name"), category: form.get("category"), date: form.get("date"), priority: form.get("priority"), done: false });
    closeModal();
    saveState();
    showToast("Tâche ajoutée");
  });
}

function openExpenseModal() {
  openModal("Ajouter une dépense", `
    <div class="field"><label for="expenseName">Dépense</label><input id="expenseName" name="name" required /></div>
    <div class="field"><label for="expenseCategory">Catégorie</label><select id="expenseCategory" name="category"><option>Lieu</option><option>Repas</option><option>Tenues</option><option>Prestataires</option><option>Animation</option><option>Transport</option></select></div>
    <div class="field"><label for="expenseAmount">Montant (€)</label><input id="expenseAmount" name="amount" type="number" min="0" step="1" required /></div>
  `, form => {
    state.expenses.push({ id: Date.now(), name: form.get("name"), category: form.get("category"), amount: Number(form.get("amount")), paid: false });
    closeModal();
    saveState();
    showToast("Dépense ajoutée");
  });
}

function openGuestModal() {
  openModal("Ajouter un invité", `
    <div class="field"><label for="guestName">Nom</label><input id="guestName" name="name" required /></div>
    <div class="field"><label for="guestSide">Famille / groupe</label><input id="guestSide" name="side" placeholder="Ex. Amis Jade" required /></div>
    <div class="field"><label for="guestStatus">Réponse</label><select id="guestStatus" name="status"><option value="pending">En attente</option><option value="confirmed">Confirmé</option><option value="declined">Décliné</option></select></div>
    <div class="field"><label for="guestAdults">Nombre de places</label><input id="guestAdults" name="adults" type="number" min="1" value="1" required /></div>
  `, form => {
    state.guests.push({ id: Date.now(), name: form.get("name"), side: form.get("side"), status: form.get("status"), adults: Number(form.get("adults")) });
    closeModal();
    saveState();
    showToast("Invité ajouté");
  });
}

document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
document.getElementById("quickAddButton").addEventListener("click", openTaskModal);
document.getElementById("addTaskButton").addEventListener("click", openTaskModal);
document.getElementById("addExpenseButton").addEventListener("click", openExpenseModal);
document.getElementById("addGuestButton").addEventListener("click", openGuestModal);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeModal();
});
document.getElementById("menuButton").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("notificationButton").addEventListener("click", () => showToast("Aucune nouvelle notification"));

document.getElementById("taskFilters").addEventListener("click", event => {
  if (!event.target.dataset.filter) return;
  taskFilter = event.target.dataset.filter;
  document.querySelectorAll("#taskFilters button").forEach(button => button.classList.toggle("active", button === event.target));
  renderTasks();
});

document.addEventListener("click", event => {
  const toggleId = event.target.dataset.toggleTask;
  if (toggleId) {
    const task = state.tasks.find(item => item.id === Number(toggleId));
    if (task) task.done = !task.done;
    saveState();
  }
  const deleteTaskId = event.target.dataset.deleteTask;
  if (deleteTaskId) {
    state.tasks = state.tasks.filter(item => item.id !== Number(deleteTaskId));
    saveState();
  }
  const deleteExpenseId = event.target.dataset.deleteExpense;
  if (deleteExpenseId) {
    state.expenses = state.expenses.filter(item => item.id !== Number(deleteExpenseId));
    saveState();
  }
  const deleteGuestId = event.target.dataset.deleteGuest;
  if (deleteGuestId) {
    state.guests = state.guests.filter(item => item.id !== Number(deleteGuestId));
    saveState();
  }
});

render();
