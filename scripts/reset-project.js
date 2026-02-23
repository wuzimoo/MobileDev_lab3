#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const appDir = path.join(process.cwd(), 'app');
const backupDir = path.join(process.cwd(), 'app-example');

function clearAppDir() {
  if (!fs.existsSync(appDir)) {
    fs.mkdirSync(appDir, { recursive: true });
  }

  for (const entry of fs.readdirSync(appDir)) {
    fs.rmSync(path.join(appDir, entry), { recursive: true, force: true });
  }

  console.log('App directory cleared.');
}

rl.question('Move files to app-example before reset? (y/N) ', (answer) => {
  const normalized = answer.trim().toLowerCase();

  if (normalized === 'y' || normalized === 'yes') {
    if (fs.existsSync(backupDir)) {
      fs.rmSync(backupDir, { recursive: true, force: true });
    }

    if (fs.existsSync(appDir)) {
      fs.renameSync(appDir, backupDir);
      console.log('Moved existing app directory to app-example.');
    }
  } else {
    console.log('Skipping move to app-example.');
  }

  clearAppDir();
  rl.close();
});
