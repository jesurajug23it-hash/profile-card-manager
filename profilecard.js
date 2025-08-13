// profileCard.js

export default function createProfileCard(name, role) {
  const card = document.createElement('div');
  card.className = 'profile-card';

  const nameElem = document.createElement('h2');
  nameElem.textContent = name;
  card.appendChild(nameElem);

  const roleElem = document.createElement('p');
  roleElem.textContent = role;
  card.appendChild(roleElem);

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Remove'; 
  deleteBtn.addEventListener('click', () => card.remove());
  card.appendChild(deleteBtn);

  return card;
}
