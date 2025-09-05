// Application state and bootstrapping

/**
 * Represents a business account record.
 */
class AccountRecord {
  constructor(id, accountName, dba, primaryContactName, headquarterLocation) {
    this.id = id;
    this.accountName = accountName;
    this.dba = dba;
    this.primaryContactName = primaryContactName;
    this.headquarterLocation = headquarterLocation;
  }
}

/**
 * Maintains and manipulates the in-memory list of accounts.
 */
class AccountStore {
  constructor(initialAccounts) {
    this.accounts = Array.isArray(initialAccounts) ? initialAccounts.slice() : [];
    this.nextId = this.accounts.length > 0 ? Math.max(...this.accounts.map(a => a.id)) + 1 : 1;
  }

  addAccount(accountName, dba, primaryContactName, headquarterLocation) {
    const record = new AccountRecord(
      this.nextId++,
      accountName.trim(),
      (dba || "").trim(),
      primaryContactName.trim(),
      headquarterLocation.trim()
    );
    this.accounts.unshift(record);
    return record;
  }

  addMany(rawRows) {
    const added = [];
    for (const row of rawRows) {
      const accountName = (row.account_name || "").trim();
      const dba = (row.dba || "").trim();
      const primaryContact = (row.primary_contact || "").trim();
      const hq = (row.hq_location || "").trim();
      if (!accountName || !primaryContact || !hq) continue;
      added.push(this.addAccount(accountName, dba, primaryContact, hq));
    }
    return added;
  }
}

/**
 * Handles DOM rendering and user interactions.
 */
class AccountUI {
  constructor(store) {
    this.store = store;
    this.cardsContainer = document.getElementById("cards-container");
    this.accountCountPill = document.getElementById("account-count");
    this.statusMessage = document.getElementById("status-message");
    this.addForm = document.getElementById("add-account-form");
    this.csvInput = document.getElementById("csv-file-input");
    this.downloadTemplateButton = document.getElementById("download-template-button");
  }

  initialize() {
    this.render();
    this.bindFormHandlers();
    this.bindCsvHandlers();
    this.bindTemplateDownload();
  }

  render() {
    this.cardsContainer.innerHTML = this.store.accounts.map(renderAccountCard).join("");
    this.accountCountPill.textContent = String(this.store.accounts.length);
  }

  bindFormHandlers() {
    this.addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(this.addForm);
      const accountName = String(formData.get("accountName") || "");
      const dba = String(formData.get("dba") || "");
      const primaryContact = String(formData.get("primaryContact") || "");
      const hqLocation = String(formData.get("hqLocation") || "");

      if (!accountName.trim() || !primaryContact.trim() || !hqLocation.trim()) {
        this.showStatus("Please fill in all required fields.", "error");
        return;
      }

      this.store.addAccount(accountName, dba, primaryContact, hqLocation);
      this.render();
      this.addForm.reset();
      this.showStatus("Account added.", "success");
    });
  }

  bindCsvHandlers() {
    this.csvInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (!window.Papa) {
        this.showStatus("CSV parser not available.", "error");
        return;
      }

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const headers = (results.meta && results.meta.fields) || [];
          const required = ["account_name", "dba", "primary_contact", "hq_location"];
          const missing = required.filter(h => !headers.includes(h));
          if (missing.length > 0) {
            this.showStatus(`Missing headers: ${missing.join(", ")}.`, "error");
            return;
          }

          const added = this.store.addMany(results.data || []);
          this.render();
          if (added.length > 0) {
            this.showStatus(`Imported ${added.length} account(s).`, "success");
          } else {
            this.showStatus("No valid rows to import.", "error");
          }
          this.csvInput.value = "";
        },
        error: () => {
          this.showStatus("Failed to parse CSV.", "error");
        }
      });
    });
  }

  bindTemplateDownload() {
    this.downloadTemplateButton.addEventListener("click", () => {
      const csv = [
        "account_name,dba,primary_contact,hq_location",
        "\"Acme Corporation\",\"Acme Co.\",\"Jane Doe\",\"Austin, TX\""
      ].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "accounts_template.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  showStatus(message, type) {
    this.statusMessage.textContent = message;
    this.statusMessage.classList.remove("success", "error");
    if (type) this.statusMessage.classList.add(type);
  }
}

function renderAccountCard(account) {
  const safe = escapeHtml;
  const dbaDisplay = account.dba ? `DBA: ${safe(account.dba)}` : "";
  return `
    <article class="card">
      <h3 class="name">${safe(account.accountName)}</h3>
      <div class="meta">
        ${account.dba ? `<div class="meta-row"><span class="meta-key">DBA</span><span>${safe(account.dba)}</span></div>` : ""}
        <div class="meta-row"><span class="meta-key">Primary Contact</span><span>${safe(account.primaryContactName)}</span></div>
        <div class="meta-row"><span class="meta-key">Headquarters</span><span>${safe(account.headquarterLocation)}</span></div>
      </div>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const initialAccounts = [
  new AccountRecord(1, "Acme Corporation", "Acme Co.", "Jane Doe", "Austin, TX"),
  new AccountRecord(2, "Globex Corporation", "Globex", "John Smith", "San Francisco, CA"),
  new AccountRecord(3, "Initech", "Initech LLC", "Peter Gibbons", "Dallas, TX"),
  new AccountRecord(4, "Umbrella Corporation", "Umbrella", "Alice Abernathy", "Raccoon City"),
  new AccountRecord(5, "Stark Industries", "Stark", "Pepper Potts", "Los Angeles, CA"),
  new AccountRecord(6, "Wayne Enterprises", "Wayne Ent.", "Lucius Fox", "Gotham City"),
  new AccountRecord(7, "Hooli", "Hooli Inc.", "Gavin Belson", "Palo Alto, CA"),
  new AccountRecord(8, "Massive Dynamic", "Massive Dyn.", "Nina Sharp", "New York, NY"),
  new AccountRecord(9, "Wonka Industries", "Wonka", "Willy Wonka", "Scranton, PA"),
  new AccountRecord(10, "Soylent Corporation", "Soylent", "Detective Thorn", "New York, NY"),
];

document.addEventListener("DOMContentLoaded", () => {
  const store = new AccountStore(initialAccounts);
  const ui = new AccountUI(store);
  ui.initialize();
});

