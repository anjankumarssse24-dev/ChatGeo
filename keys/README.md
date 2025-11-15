# Service Account Keys

This directory contains Google Cloud Platform service account keys for Google Earth Engine authentication.

## Setup

1. Copy `service-account.json.example` to `service-account.json`
2. Replace the placeholder values with your actual service account credentials
3. **NEVER commit the actual `service-account.json` file to Git**

## Getting Your Service Account Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Navigate to IAM & Admin > Service Accounts
4. Create or select a service account
5. Create a new key (JSON format)
6. Download and save as `service-account.json` in this directory

## Important

⚠️ **The actual `service-account.json` file is in `.gitignore` and should NEVER be committed to version control.**
