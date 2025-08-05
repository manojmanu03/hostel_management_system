const axios = require('axios');

const testLoginAPI = async () => {
  try {
    console.log('🧪 Testing Login API Endpoint...');
    
    const loginData = {
      email: 'admin@hostelhaven.com',
      password: 'Admin@2024!'
    };
    
    console.log('📡 Making POST request to /api/auth/login...');
    console.log('📧 Email:', loginData.email);
    console.log('🔑 Password:', loginData.password);
    
    const response = await axios.post('http://localhost:5000/api/auth/login', loginData, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
    
    console.log('✅ API Response Status:', response.status);
    console.log('📦 Response Data:', JSON.stringify(response.data, null, 2));
    
    if (response.data.success) {
      console.log('🎉 LOGIN API TEST SUCCESSFUL!');
      console.log('🔐 Token received:', response.data.token ? 'Yes' : 'No');
    } else {
      console.log('❌ LOGIN API TEST FAILED');
      console.log('💬 Error message:', response.data.message);
    }
    
  } catch (error) {
    console.error('❌ API Test Error:');
    if (error.response) {
      console.error('📊 Status:', error.response.status);
      console.error('💬 Message:', error.response.data?.message || error.response.data);
    } else if (error.request) {
      console.error('🌐 Network Error: No response received');
      console.error('🔗 Make sure backend server is running on http://localhost:5000');
    } else {
      console.error('⚠️ Error:', error.message);
    }
  }
};

// Install axios if not present
try {
  require('axios');
  testLoginAPI();
} catch (e) {
  console.log('📦 Installing axios...');
  const { exec } = require('child_process');
  exec('npm install axios', (error, stdout, stderr) => {
    if (error) {
      console.error('❌ Failed to install axios:', error);
      return;
    }
    console.log('✅ Axios installed successfully');
    delete require.cache[require.resolve('axios')];
    testLoginAPI();
  });
}
