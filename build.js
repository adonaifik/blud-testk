// Build script to inject API URL into static files and prepare for Netlify
const fs = require('fs');
const path = require('path');

// Get API URL from environment variable or use default
const API_URL = process.env.API_BASE_URL || 'https://blood-testing-api.onrender.com';

// Read the app.js file
const appJsPath = path.join(__dirname, 'static', 'app.js');
let appJsContent = fs.readFileSync(appJsPath, 'utf8');

// Replace the API_BASE_URL configuration
// Match the IIFE pattern we're using
const apiUrlPattern = /return 'https:\/\/blood-testing-api\.onrender\.com';/;
const newApiUrl = `return '${API_URL}';`;

if (apiUrlPattern.test(appJsContent)) {
    appJsContent = appJsContent.replace(apiUrlPattern, newApiUrl);
    fs.writeFileSync(appJsPath, appJsContent, 'utf8');
    console.log(`✅ Updated API_BASE_URL to: ${API_URL}`);
} else {
    console.log('⚠️  Could not find API_BASE_URL pattern in app.js');
    console.log('   This is okay if running locally or API URL is already set');
}

// Copy static files to templates directory for Netlify
const templatesDir = path.join(__dirname, 'templates');
const staticDir = path.join(__dirname, 'static');

// Create static directory in templates if it doesn't exist
const templatesStaticDir = path.join(templatesDir, 'static');
if (!fs.existsSync(templatesStaticDir)) {
    fs.mkdirSync(templatesStaticDir, { recursive: true });
}

// Copy static files
const filesToCopy = ['app.js', 'styles.css'];
filesToCopy.forEach(file => {
    const src = path.join(staticDir, file);
    const dest = path.join(templatesStaticDir, file);
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        console.log(`✅ Copied ${file} to templates/static/`);
    }
});

console.log('✅ Build complete!');

