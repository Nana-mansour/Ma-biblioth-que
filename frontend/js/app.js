import { livresApi } from './api.js';

const tbody = document.getElementById('livres-tbody');
const alertZone = document.getElementById('alert-zone');
const form = document.getElementById('livre-form');
const formTitle = document.getElementById('form-title');
const idInput = document.getElementById('livre-id');
const titreInput = document.getElementById('titre');
const auteurInput = document.getElementById('auteur');
const prixInput = document.getElementById('prix');
const quantiteInput = document.getElementById('quantite');
const btnCancel = document.getElementById('btn-cancel');
const btnRefresh = document.getElementById('btn-refresh');

const deleteModalEl = document.getElementById('deleteModal');
const deleteModal = new bootstrap.Modal(deleteModalEl);
const deleteTitreEl = document.getElementById('delete-livre-titre');
const btnConfirmDelete = document.getElementById('btn-confirm-delete');

let pendingDeleteId = null;
let cacheLivres = [];

function showAlert(type, message) {
  alertZone.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${escapeHtml(message)}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function resetForm() {
  idInput.value = '';
  form.reset();
  formTitle.textContent = 'Ajouter un livre';
  btnCancel.classList.add('d-none');
}

function startEdit(livre) {
  idInput.value = livre.id;
  titreInput.value = livre.titre;
  auteurInput.value = livre.auteur;
  prixInput.value = livre.prix;
  quantiteInput.value = livre.quantite;
  formTitle.textContent = `Modifier le livre #${livre.id}`;
  btnCancel.classList.remove('d-none');
  titreInput.focus();
}

function renderTable(livres) {
  if (!livres.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">Aucun livre enregistré.</td></tr>';
    return;
  }

  tbody.innerHTML = livres.map((livre) => `
    <tr>
      <td>${livre.id}</td>
      <td>${escapeHtml(livre.titre)}</td>
      <td>${escapeHtml(livre.auteur)}</td>
      <td>${Number(livre.prix).toFixed(2)} €</td>
      <td>${livre.quantite}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-warning me-1" data-action="edit" data-id="${livre.id}">Modifier</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${livre.id}">Supprimer</button>
      </td>
    </tr>`).join('');
}

async function loadLivres() {
  try {
    const response = await livresApi.list();
    cacheLivres = Array.isArray(response) ? response : (response?.data ?? []);
    renderTable(cacheLivres);
  } catch (err) {
    showAlert('danger', `Chargement impossible : ${err.message}`);
  }
}


form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = {
    titre: titreInput.value.trim(),
    auteur: auteurInput.value.trim(),
    prix: Number(prixInput.value),
    quantite: Number(quantiteInput.value),
  };

  try {
    if (idInput.value) {
      await livresApi.update(idInput.value, data);
      showAlert('success', 'Livre mis à jour avec succès.');
    } else {
      await livresApi.create(data);
      showAlert('success', 'Livre ajouté avec succès.');
    }
    resetForm();
    await loadLivres();
  } catch (err) {
    showAlert('danger', err.message);
  }
});

btnCancel.addEventListener('click', resetForm);


btnRefresh.addEventListener('click', loadLivres);

tbody.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const id = Number(button.dataset.id);
  const livre = cacheLivres.find((item) => Number(item.id) === id);
  if (!livre) return;

  if (button.dataset.action === 'edit') {
    startEdit(livre);
  } else if (button.dataset.action === 'delete') {
    pendingDeleteId = id;
    deleteTitreEl.textContent = livre.titre;
    deleteModal.show();
  }
});

btnConfirmDelete.addEventListener('click', async () => {
  if (pendingDeleteId === null) return;
  try {
    await livresApi.remove(pendingDeleteId);
    deleteModal.hide();
    pendingDeleteId = null;
    showAlert('success', 'Livre supprimé avec succès.');
    await loadLivres();
  } catch (err) {
    showAlert('danger', err.message);
  }
});

loadLivres();