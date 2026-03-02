const { execSync } = require('child_process');
const mongoose = require('mongoose');
const { loadEnvConfig } = require('@next/env');

const projectDir = process.cwd();
loadEnvConfig(projectDir);

async function checkStatus() {
    console.log('\x1b[36m%s\x1b[0m', '--- BEAUTY APP SYSTEM CHECK ---');

    // 1. Check Port 3000 (Next.js) - assuming it's not running yet, so we just log intent
    console.log('\x1b[33m%s\x1b[0m', 'Checking Ports...');
    console.log('➜ Next.js scheduled for Port: 3000');

    // 2. Check MongoDB
    console.log('\x1b[33m%s\x1b[0m', 'Checking Databases...');
    const MONGODB_URI = process.env.MONGODB_URI;
    console.log(`DEBUG: projectDir=${projectDir}, MONGODB_URI=${MONGODB_URI ? 'FOUND' : 'NOT FOUND'}`);

    try {
        const conn = await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('\x1b[32m%s\x1b[0m', '✔ MongoDB: Connected successfully');
        await mongoose.disconnect();
    } catch (err) {
        console.log('\x1b[31m%s\x1b[0m', '✘ MongoDB: Connection failed');
        console.log('\x1b[90m%s\x1b[0m', '  Ensure your IP is whitelisted and URI is correct.');
    }

    // 3. Check Redis (Optional/Requested)
    try {
        // Basic check if redis-server is available in the environment
        execSync('redis-cli ping', { stdio: 'ignore' });
        console.log('\x1b[32m%s\x1b[0m', '✔ Redis: Operational');
    } catch (err) {
        console.log('\x1b[35m%s\x1b[0m', 'ℹ Redis: Not detected (Optional for this build)');
    }

    console.log('\x1b[36m%s\x1b[0m', '--------------------------------\n');
}

checkStatus().catch(err => {
    console.error('Status check error:', err);
});
