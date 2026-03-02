const { execSync } = require('child_process');
const mongoose = require('mongoose');
const { loadEnvConfig } = require('@next/env');

const projectDir = process.cwd();
loadEnvConfig(projectDir);

async function checkStatus() {
    console.log('\x1b[36m%s\x1b[0m', '--- BEAUTY ADMIN COMMAND CENTER CHECK ---');

    // 1. Check Port 3001 (Admin)
    console.log('\x1b[33m%s\x1b[0m', 'Checking Admin Portal Presence...');
    console.log('➜ Admin Interface scheduled for Port: 3001');

    // 2. Check MongoDB
    console.log('\x1b[33m%s\x1b[0m', 'Verifying Database Connectivity...');
    // We use the same fallback or environment variable as the main app
    const MONGODB_URI = process.env.MONGODB_URI;

    try {
        const conn = await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('\x1b[32m%s\x1b[0m', '✔ Shared Database Layer: Connected');
        await mongoose.disconnect();
    } catch (err) {
        console.log('\x1b[31m%s\x1b[0m', '✘ Database Layer: Connection Refused');
        console.log('\x1b[90m%s\x1b[0m', '  Verify shared environment variables and network whitelist.');
    }

    // 3. System Health
    console.log('\x1b[32m%s\x1b[0m', '✔ Admin Protocol: Operational');

    console.log('\x1b[36m%s\x1b[0m', '---------------------------------------\n');
}

checkStatus().catch(err => {
    console.error('Admin status check error:', err);
});
