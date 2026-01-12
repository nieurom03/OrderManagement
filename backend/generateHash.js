// Script to generate bcrypt hash for password
const bcrypt = require('bcryptjs');

const password = 'password123';
const hash = bcrypt.hashSync(password, 10);

console.log('Password:', password);
console.log('Hash:', hash);
console.log('\nUse this hash in users.json');

// Test the hash
const isValid = bcrypt.compareSync(password, hash);
console.log('\nHash validation:', isValid ? '✓ Valid' : '✗ Invalid');

