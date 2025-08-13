// main.js

import createProfileCard from './profileCard.js';
import greet, { add, multiply } from './mathUtils.js';

const btn = document.getElementById('add-profile-btn');
const container = document.getElementById('profiles-container');

btn.addEventListener('click', () => {
  const name = prompt('Enter name:');
  const role = prompt('Enter role:');
  if (!name || !role) {
    alert('Name and Role are required!');
    return;
  }

  alert(greet(name));

  const card = createProfileCard(name, role);
  container.appendChild(card);
});

// Just demonstrating usage of named exports:
console.log('2 + 3 =', add(2, 3));
console.log('4 × 5 =', multiply(4, 5));
