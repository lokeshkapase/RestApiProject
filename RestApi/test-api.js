// Test script to demonstrate the User REST API
// Run this after starting the server with: node app.js

const testAPI = async () => {
    const baseURL = 'http://localhost:3000/api/users';
    
    console.log('🚀 Testing User REST API\n');
    
    // Test data
    const testUser = {
        first_name: "John",
        last_name: "Doe",
        email: "john.doe@example.com",
        gender: "Male",
        job_title: "Software Developer"
    };
    
    try {
        // Test 1: Create a new user (POST)
        console.log('1. Creating a new user...');
        const createResponse = await fetch(baseURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testUser)
        });
        const createdUser = await createResponse.json();
        console.log('✅ User created:', createdUser);
        
        const userId = createdUser.data._id;
        
        // Test 2: Get all users (GET)
        console.log('\n2. Getting all users...');
        const getAllResponse = await fetch(baseURL);
        const allUsers = await getAllResponse.json();
        console.log('✅ All users:', allUsers);
        
        // Test 3: Get user by ID (GET)
        console.log('\n3. Getting user by ID...');
        const getByIdResponse = await fetch(`${baseURL}/${userId}`);
        const userById = await getByIdResponse.json();
        console.log('✅ User by ID:', userById);
        
        // Test 4: Update user (PUT)
        console.log('\n4. Updating user...');
        const updateData = {
            first_name: "Jane",
            job_title: "Senior Software Developer"
        };
        const updateResponse = await fetch(`${baseURL}/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });
        const updatedUser = await updateResponse.json();
        console.log('✅ User updated:', updatedUser);
        
        // Test 5: Delete user (DELETE)
        console.log('\n5. Deleting user...');
        const deleteResponse = await fetch(`${baseURL}/${userId}`, {
            method: 'DELETE'
        });
        const deleteResult = await deleteResponse.json();
        console.log('✅ User deleted:', deleteResult);
        
        console.log('\n🎉 All tests completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
};

// Run tests if this file is executed directly
if (require.main === module) {
    testAPI();
}

module.exports = testAPI;

