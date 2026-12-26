const STORAGE_KEY = "mariage-2027-pilotage";
const TOTAL_BUDGET = 10000;
const TASKS_VERSION = 1;
const EXPENSES_VERSION = 1;

const defaults = {
  tasks: [
    { id: 2, name: "Réserver le lieu : La Grange Aux Rêves", category: "Lieu", date: "", priority: "medium", done: true, details: "Lieu de réception réservé à Pihen-lès-Guînes." },
    { id: 3, name: "Réserver le DJ", category: "Prestataires", date: "", priority: "medium", done: true, details: "DJ confirmé pour le mariage du 19/06/2027." },
    { id: 4, name: "Réserver le débitant de boissons : Charlemagne Boissons", category: "Repas", date: "", priority: "medium", done: true, details: "Fournisseur boissons validé à Autingues." },
    { id: 5, name: "Valider et préparer les invitations", category: "Invitations", date: "", priority: "medium", done: true, details: "Invitations OK." },
    { id: 6, name: "Réserver la décoratrice", category: "Lieu", date: "", priority: "medium", done: true, details: "Décoratrice confirmée." },
    { id: 7, name: "Trouver & valider le traiteur italien", category: "Repas", date: "2027-02-28", priority: "high", done: false, details: "Dégustations, devis et validation du vin d'honneur (antipasti, focaccia, arancini, bruschettas), du repas, du dessert, du personnel de service, des boissons avec Charlemagne et des repas prestataires." },
    { id: 8, name: "Réserver photographe / vidéaste", category: "Prestataires", date: "2027-02-28", priority: "high", done: false, details: "Comparer portfolios, tarifs et disponibilités pour le 19/06/2027." },
    { id: 9, name: "Réserver coiffeur(se) et maquilleur(se)", category: "Prestataires", date: "2027-02-28", priority: "high", done: false, details: "Réserver les créneaux du jour J et prévoir une date d'essai." },
    { id: 10, name: "Vérifier fleuriste (inclus avec décoratrice ou séparé ?)", category: "Lieu", date: "2027-02-28", priority: "medium", done: false, details: "Bouquet, boutonnières, arche et centres de table (style italien : olivier, citronniers, fleurs blanches)." },
    { id: 11, name: "Tenues : essayages et commandes robe & costume", category: "Tenues", date: "2027-02-28", priority: "high", done: false, details: "Lancer les essayages et commandes pour anticiper les délais de retouches." },
    { id: 12, name: "Dossier mairie & cérémonie (église ou laïque)", category: "Cérémonie", date: "2027-02-28", priority: "high", done: false, details: "Rassembler les pièces du dossier civil, fixer le rendez-vous de dépôt en mairie et confirmer l'église ou l'officiant laïque." },
    { id: 13, name: "Lister les hébergements proches (Pihen-lès-Guînes / Autingues)", category: "Invitations", date: "2027-02-28", priority: "medium", done: false, details: "Repérer gîtes, chambres d'hôtes et hôtels et partager la liste aux invités." },
    { id: 14, name: "Commander et faire graver les alliances", category: "Tenues", date: "2027-03-31", priority: "medium", done: false, details: "Prévoir la boîte ou le porte-alliances." },
    { id: 15, name: "Affiner la commande boissons avec Charlemagne Boissons", category: "Repas", date: "2027-03-31", priority: "medium", done: false, details: "Bar à Spritz (Aperol, Hugo, Limoncello), Prosecco et vins italiens, softs, eau, glaçons et consignes/retours." },
    { id: 16, name: "Point d'étape avec la décoratrice", category: "Lieu", date: "2027-03-31", priority: "medium", done: false, details: "Valider le plan de salle, les centres de table, la lumière et la signalétique." },
    { id: 17, name: "Premier essai coiffure & maquillage", category: "Prestataires", date: "2027-03-31", priority: "medium", done: false, details: "Faire des photos de l'essai." },
    { id: 18, name: "Relancer les invités sans réponse (RSVPs)", category: "Invitations", date: "2027-03-31", priority: "medium", done: false, details: "Rappel amical pour clôturer la liste fin avril." },
    { id: 19, name: "Clôturer la liste finale des invités & régimes spéciaux", category: "Invitations", date: "2027-04-30", priority: "high", done: false, details: "Compter adultes, enfants et prestataires, relever les allergies, puis transmettre les informations au traiteur et au lieu." },
    { id: 20, name: "Finaliser le plan de table & noms des tables", category: "Invitations", date: "2027-04-30", priority: "medium", done: false, details: "Idée : noms de villes, régions ou cépages italiens." },
    { id: 21, name: "Cérémonie : vœux, textes et musiques", category: "Cérémonie", date: "2027-04-30", priority: "medium", done: false, details: "Partager les choix musicaux avec le DJ et l'officiant." },
    { id: 22, name: "Logistique retour (taxis/navettes) & brunch du dimanche", category: "Invitations", date: "2027-04-30", priority: "medium", done: false, details: "Étudier l'option pizza truck ou les restes d'antipasti/focaccia pour le lendemain." },
    { id: 23, name: "Commander les cadeaux invités", category: "Invitations", date: "2027-04-30", priority: "medium", done: false, details: "Huile d'olive, fioles de Limoncello ou dragées italiennes." },
    { id: 24, name: "Essayages finaux des tenues & rodage des chaussures", category: "Tenues", date: "2027-05-31", priority: "medium", done: false, details: "Dernières retouches et test confort des chaussures." },
    { id: 25, name: "Réunion technique avec le DJ", category: "Prestataires", date: "2027-05-31", priority: "medium", done: false, details: "Déroulé musical, entrée, ouverture de bal et morceaux interdits." },
    { id: 26, name: "Réunion technique avec La Grange Aux Rêves", category: "Lieu", date: "2027-05-31", priority: "medium", done: false, details: "Horaires d'accès, plan B météo pour le vin d'honneur, fermeture et sécurité." },
    { id: 27, name: "Coordination finale traiteur & Charlemagne Boissons", category: "Repas", date: "2027-05-31", priority: "medium", done: false, details: "Confirmer les horaires de livraison, le stockage au frais et le service." },
    { id: 28, name: "Imprimer papeterie jour J (menus, marque-places, livrets)", category: "Invitations", date: "2027-05-31", priority: "medium", done: false, details: "Vérifier l'orthographe de tous les prénoms et menus." },
    { id: 29, name: "Préparer les soldes prestataires & pourboires", category: "Prestataires", date: "2027-05-31", priority: "medium", done: false, details: "Préparer les enveloppes et planifier les virements." },
    { id: 30, name: "Confirmer horaires & contact référent à tous les prestataires", category: "Prestataires", date: "2027-06-19", priority: "high", done: false, details: "Envoyer le planning du jour J et le numéro du témoin référent." },
    { id: 31, name: "Préparer le dossier Jour J & kit toilettes", category: "Lieu", date: "2027-06-19", priority: "medium", done: false, details: "Contrats, contacts d'urgence, planning, urne, livre d'or et kit toilettes (pansements, épingles, déo, anti-moustiques)." },
    { id: 32, name: "Réceptionner boissons & déposer la déco restante (J-4 à J-2)", category: "Repas", date: "2027-06-17", priority: "medium", done: false, details: "Contrôler les quantités, la fraîcheur et vérifier la météo." },
  ],
  taskVersion: TASKS_VERSION,
  expensesVersion: EXPENSES_VERSION,
  expenses: [
    { id: 1, name: "Lieu de réception", category: "Lieu", amount: 2700, paidAmount: 1000 },
    { id: 2, name: "Photographe", category: "Prestataires", amount: 1200, paidAmount: null },
    { id: 3, name: "Tenues & accessoires", category: "Tenues", amount: 950, paidAmount: null },
    { id: 4, name: "Traiteur", category: "Repas", amount: 4200, paidAmount: null },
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
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const state = { ...defaults, ...saved };

    if (Array.isArray(saved.tasks) && saved.taskVersion !== TASKS_VERSION) {
      const legacyTaskNames = new Set([
        "Confirmer le traiteur",
        "Envoyer les faire-part",
        "Réserver les photobooths",
        "Choisir la robe",
        "Réserver la salle",
      ]);
      state.tasks = [...defaults.tasks, ...saved.tasks.filter(task => !legacyTaskNames.has(task.name))];
    }
    state.taskVersion = TASKS_VERSION;

    if (Array.isArray(saved.expenses) && saved.expensesVersion !== EXPENSES_VERSION) {
      const provisionalExpenseNames = new Set([
        "Photographe",
        "Tenues & accessoires",
        "Traiteur",
      ]);
      state.expenses = saved.expenses.map(expense => {
        if (expense.id === 1 && expense.name === "Acompte salle") {
          return { ...expense, name: "Lieu de réception", amount: 2700, paidAmount: 1000 };
        }
        if (provisionalExpenseNames.has(expense.name)) {
          return { ...expense, paidAmount: null };
        }
        return {
          ...expense,
          paidAmount: expense.paidAmount ?? (expense.paid === true ? Number(expense.amount) : expense.paid === false ? 0 : null),
        };
      });
    }
    state.expensesVersion = EXPENSES_VERSION;

    return state;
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

  const estimated = state.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const budgetPercent = TOTAL_BUDGET ? Math.min(Math.round(estimated / TOTAL_BUDGET * 100), 100) : 0;
  document.getElementById("budgetStat").textContent = formatEuro(estimated);
  document.getElementById("budgetProgress").style.width = `${budgetPercent}%`;
  document.getElementById("budgetRemainingLabel").textContent = `${formatEuro(TOTAL_BUDGET - estimated)} restants`;
  document.getElementById("budgetDonutValue").textContent = formatEuro(estimated);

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
      <div><span class="task-name">${escapeHtml(task.name)}</span><span class="task-meta"><span class="priority ${task.priority}"></span>${escapeHtml(task.category)} · ${escapeHtml(task.details || "")}</span></div>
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
    const end = estimated ? cursor + amount / estimated * 100 : cursor;
    cursor = end;
    return `${colors[index]} ${start}% ${end}%`;
  });
  document.getElementById("budgetDonut").style.background = estimated ? `conic-gradient(${segments.join(",")})` : "#efede7";
  document.getElementById("budgetLegend").innerHTML = entries.map(([category, amount], index) => `
    <div class="legend-row">
      <span class="legend-dot" style="background:${colors[index]}"></span>
      <span>${escapeHtml(category)}</span>
      <strong>${formatEuro(amount)}</strong>
    </div>
  `).join("");

  const weddingDate = new Date("2027-06-19T12:00:00");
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
        <div><strong>${escapeHtml(task.name)}</strong><span class="task-detail">${escapeHtml(task.details || "")}</span></div>
        <span>${escapeHtml(task.category)}</span>
        <span><span class="status ${task.done ? "done" : "todo"}">${task.done ? "Terminée" : formatDate(task.date)}</span></span>
        <div class="row-actions"><button class="icon-action" data-delete-task="${task.id}" aria-label="Supprimer">×</button></div>
      </div>
    `).join("")}
  `;
}

function renderBudget() {
  const estimated = state.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const paid = state.expenses.reduce((sum, expense) => sum + (expense.paidAmount == null ? 0 : Number(expense.paidAmount)), 0);
  document.getElementById("totalBudget").textContent = formatEuro(TOTAL_BUDGET);
  document.getElementById("spentBudget").textContent = formatEuro(estimated);
  document.getElementById("paidBudget").textContent = formatEuro(paid);
  document.getElementById("remainingBudget").textContent = formatEuro(TOTAL_BUDGET - estimated);
  document.getElementById("expenseTable").innerHTML = `
    <div class="table-row header"><span>Dépense</span><span>Catégorie</span><span>Montant</span><span>Payé</span><span>Restant</span><span></span></div>
    ${state.expenses.map(expense => `
      <div class="table-row">
        <strong>${escapeHtml(expense.name)}</strong>
        <span class="category-chip">${escapeHtml(expense.category)}</span>
        <strong>${formatEuro(expense.amount)}</strong>
        <span>${expense.paidAmount == null ? "À confirmer" : formatEuro(expense.paidAmount)}</span>
        <span>${expense.paidAmount == null ? "À confirmer" : formatEuro(Math.max(expense.amount - expense.paidAmount, 0))}</span>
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
    <div class="field"><label for="taskCategory">Catégorie</label><select id="taskCategory" name="category"><option>Lieu</option><option>Repas</option><option>Invitations</option><option>Tenues</option><option>Prestataires</option><option>Cérémonie</option><option>Animation</option></select></div>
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
    <div class="field"><label for="expensePaidAmount">Déjà payé (€)</label><input id="expensePaidAmount" name="paidAmount" type="number" min="0" step="1" value="0" /></div>
  `, form => {
    const amount = Number(form.get("amount"));
    const paidAmount = Number(form.get("paidAmount") || 0);
    if (paidAmount > amount) {
      showToast("Le montant payé ne peut pas dépasser le coût total");
      return;
    }
    state.expenses.push({ id: Date.now(), name: form.get("name"), category: form.get("category"), amount, paidAmount });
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
