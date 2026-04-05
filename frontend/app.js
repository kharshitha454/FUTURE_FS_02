const API = 'http://localhost:5000/api/leads';

// Load leads on page load
window.onload = fetchLeads;

async function fetchLeads() {
  const res = await fetch(API);
  const leads = await res.json();
  renderLeads(leads);
  updateStats(leads);
}

function updateStats(leads) {
  document.getElementById('totalLeads').textContent = `Total Leads: ${leads.length}`;
  document.getElementById('newLeads').textContent = `New: ${leads.filter(l => l.status === 'new').length}`;
  document.getElementById('contactedLeads').textContent = `Contacted: ${leads.filter(l => l.status === 'contacted').length}`;
  document.getElementById('convertedLeads').textContent = `Converted: ${leads.filter(l => l.status === 'converted').length}`;
}

function renderLeads(leads) {
  const tbody = document.getElementById('leadsTable');
  tbody.innerHTML = '';
  leads.forEach(lead => {
    tbody.innerHTML += `
      <tr>
        <td>${lead.name}</td>
        <td>${lead.email}</td>
        <td>${lead.phone || '-'}</td>
        <td>${lead.source}</td>
        <td>
          <select onchange="updateStatus('${lead._id}', this.value)">
            <option ${lead.status === 'new' ? 'selected' : ''} value="new">🔵 New</option>
            <option ${lead.status === 'contacted' ? 'selected' : ''} value="contacted">🟡 Contacted</option>
            <option ${lead.status === 'converted' ? 'selected' : ''} value="converted">🟢 Converted</option>
          </select>
        </td>
        <td>${lead.notes || '-'}</td>
        <td><button class="btn-delete" onclick="deleteLead('${lead._id}')">Delete</button></td>
      </tr>`;
  });
}

// Add Lead
document.getElementById('openModal').onclick = () => document.getElementById('modal').classList.add('show');
document.getElementById('closeModal').onclick = () => document.getElementById('modal').classList.remove('show');

document.getElementById('saveLead').onclick = async () => {
  const lead = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    source: document.getElementById('source').value,
    notes: document.getElementById('notes').value,
  };
  if (!lead.name || !lead.email) return alert('Name and Email are required!');
  await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
  document.getElementById('modal').classList.remove('show');
  fetchLeads();
};

// Update Status
async function updateStatus(id, status) {
  await fetch(`${API}/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
  fetchLeads();
}

// Delete Lead
async function deleteLead(id) {
  if (!confirm('Delete this lead?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  fetchLeads();
}

// Search
document.getElementById('search').oninput = async (e) => {
  const res = await fetch(API);
  const leads = await res.json();
  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(e.target.value.toLowerCase()) ||
    l.email.toLowerCase().includes(e.target.value.toLowerCase())
  );
  renderLeads(filtered);
};