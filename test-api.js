// ============================================
// SCRIPT DE TEST DE L'API BACKEND
// ============================================
// Utilité: Tester que le backend fonctionne sans lancer le frontend
// Commande: node test-api.js

// ============================================
// TEST 1: CONNEXION (LOGIN)
// ============================================
async function testLogin() {
  try {
    console.log('🔄 Test de connexion...');
    
    // Envoie une requête POST à l'API de login
    const response = await fetch('http://localhost:3002/api/auth/login', {
      method: 'POST', // Type de requête
      headers: {
        'Content-Type': 'application/json' // On envoie du JSON
      },
      // Données envoyées: username et password
      body: JSON.stringify({ username: 'admin', password: '123' })
    });

    // Récupère la réponse en JSON
    const data = await response.json();
    console.log('✅ Test de connexion réussi!');
    console.log('Réponse:', JSON.stringify(data, null, 2));
    
    // Devrait retourner: { success: true, user: {...}, token: 'admin-001' }
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

// ============================================
// TEST 2: RÉCUPÉRATION DES UTILISATEURS
// ============================================
async function testGetUsers() {
  try {
    console.log('\n🔄 Test récupération utilisateurs...');
    
    // Envoie une requête GET pour récupérer tous les utilisateurs
    const response = await fetch('http://localhost:3002/api/auth/users');
    const data = await response.json();
    
    console.log('✅ Utilisateurs récupérés!');
    console.log('Nombre:', data.users.length); // Affiche combien d'utilisateurs
    console.log('Utilisateurs:', JSON.stringify(data.users, null, 2));
    
    // Devrait retourner: { users: [{id, username, role}, ...] }
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

// ============================================
// EXÉCUTION DES TESTS
// ============================================
async function runTests() {
  await testLogin();      // Test 1: Login
  await testGetUsers();   // Test 2: Récupérer users
}

// Lance tous les tests
runTests();
