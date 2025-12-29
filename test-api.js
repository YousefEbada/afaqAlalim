// Simple test script to verify the login API endpoints
// Run with: node test-api.js

const axios = require('axios');

const API_BASE = 'http://localhost:5000';

// Test data
const testUsers = {
  admin: {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@test.com',
    password: 'password123',
    role: 'admin',
    birthDate: '1990-01-01'
  },
  teacher: {
    firstName: 'Teacher',
    lastName: 'User',
    email: 'teacher@test.com',
    password: 'password123',
    role: 'teacher',
    birthDate: '1990-01-01'
  },
  user: {
    firstName: 'Regular',
    lastName: 'User',
    email: 'user@test.com',
    password: 'password123',
    role: 'user',
    birthDate: '1990-01-01'
  }
};

async function testRegistration(userData) {
  try {
    console.log(`\n🔵 Testing registration for ${userData.role}...`);
    const response = await axios.post(`${API_BASE}/users/register`, userData);
    console.log(`✅ Registration successful for ${userData.role}:`, response.data.message);
    return true;
  } catch (error) {
    if (error.response?.status === 409) {
      console.log(`⚠️ User ${userData.role} already exists, skipping registration`);
      return true;
    }
    console.log(`❌ Registration failed for ${userData.role}:`, error.response?.data?.message || error.message);
    return false;
  }
}

async function testLogin(email, password, expectedRole) {
  try {
    console.log(`\n🔵 Testing login for ${expectedRole}...`);
    const response = await axios.post(`${API_BASE}/users/login`, {
      email,
      password
    });
    
    console.log(`✅ Login successful for ${expectedRole}:`, response.data.message);
    console.log(`   Role: ${response.data.user.role}`);
    console.log(`   Token received: ${response.data.token ? 'Yes' : 'No'}`);
    console.log(`   User data: ${JSON.stringify(response.data.user, null, 2)}`);
    
    return response.data;
  } catch (error) {
    console.log(`❌ Login failed for ${expectedRole}:`, error.response?.data?.message || error.message);
    return null;
  }
}

async function testNonExistentUser() {
  try {
    console.log(`\n🔵 Testing login with non-existent user...`);
    const response = await axios.post(`${API_BASE}/users/login`, {
      email: 'nonexistent@test.com',
      password: 'password123'
    });
    console.log(`❌ Unexpected success for non-existent user`);
  } catch (error) {
    if (error.response?.status === 404) {
      console.log(`✅ Correctly rejected non-existent user:`, error.response.data.message);
    } else {
      console.log(`❌ Unexpected error for non-existent user:`, error.response?.data?.message || error.message);
    }
  }
}

async function testWrongPassword() {
  try {
    console.log(`\n🔵 Testing login with wrong password...`);
    const response = await axios.post(`${API_BASE}/users/login`, {
      email: testUsers.admin.email,
      password: 'wrongpassword'
    });
    console.log(`❌ Unexpected success with wrong password`);
  } catch (error) {
    if (error.response?.status === 401) {
      console.log(`✅ Correctly rejected wrong password:`, error.response.data.message);
    } else {
      console.log(`❌ Unexpected error for wrong password:`, error.response?.data?.message || error.message);
    }
  }
}

async function runTests() {
  console.log('🚀 Starting Login System Tests...\n');
  
  // Test registration for all user types
  for (const [role, userData] of Object.entries(testUsers)) {
    await testRegistration(userData);
  }
  
  // Test login for all user types
  for (const [role, userData] of Object.entries(testUsers)) {
    await testLogin(userData.email, userData.password, role);
  }
  
  // Test error scenarios
  await testNonExistentUser();
  await testWrongPassword();
  
  console.log('\n🏁 Tests completed!');
}

// Run tests if this script is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { runTests, testUsers };

