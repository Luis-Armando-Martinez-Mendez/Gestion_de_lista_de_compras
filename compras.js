if (localStorage.getItem('auth') !== 'true') {
  window.location.href = 'login.html';
}

const itemForm = document.getElementById('itemForm');
const itemInput = document.getElementById('itemInput');
const itemList = document.getElementById('itemList');
const logoutBtn = document.getElementById('logoutBtn');
const edititemModal = new bootstrap.Modal(document.getElementById('edititemModal'));
const edititemInput = document.getElementById('edititemInput');
const edititemIndex = document.getElementById('edititemIndex');
const saveEditBtn = document.getElementById('saveEditBtn');

let items = JSON.parse(localStorage.getItem('items')) || [];

function renderitems() {
  itemList.innerHTML = '';
  items.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
      <span>${item}</span>
      <div>
        <button class="btn btn-sm btn-primary me-2" onclick="openEditModal(${index})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deleteitem(${index})">Eliminar</button>
      </div>
    `;
    itemList.appendChild(li);
  });
}

function openEditModal(index) {
  edititemInput.value = items[index];
  edititemIndex.value = index;
  edititemModal.show();
}

function saveEdititem() {
  const index = parseInt(edititemIndex.value);
  const newitem = edititemInput.value.trim();
  if (newitem !== '') {
    items[index] = newitem;
    localStorage.setItem('items', JSON.stringify(items));
    renderitems();
    edititemModal.hide();
  }
}

function deleteitem(index) {
  items.splice(index, 1);
  localStorage.setItem('items', JSON.stringify(items));
  renderitems();
}

itemForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const newitem = itemInput.value.trim();
  if (newitem !== '') {
    items.push(newitem);
    localStorage.setItem('items', JSON.stringify(items));
    itemInput.value = '';
    renderitems();
  }
});

saveEditBtn.addEventListener('click', saveEdititem);

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('auth');
  window.location.href = 'login.html';
});

renderitems();


function deleteItem(index) {
  items.splice(index, 1);
  localStorage.setItem('items', JSON.stringify(items));
  renderItems();
}


itemForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const newItem = itemInput.value.trim();
  if (newItem !== '') {
    items.push(newItem);
    localStorage.setItem('items', JSON.stringify(items));
    itemInput.value = '';
    renderItems();
  }
});

saveEditBtn.addEventListener('click', saveEditItem);



document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-background')) {
    closeEditModal();
  }
});

renderItems();
