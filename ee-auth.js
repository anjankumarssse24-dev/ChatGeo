const ee = require('@google/earthengine');
const { GoogleAuth } = require('google-auth-library');
const path = require('path');
const fs = require('fs');

async function authenticate() {
  try {
    const keyPath = path.join(__dirname, 'keys', 'service-account.json');
    
    // Check if the key file exists
    if (!fs.existsSync(keyPath)) {
      throw new Error(`Service account key not found at: ${keyPath}`);
    }

    const serviceAccount = require(keyPath);

    return new Promise((resolve, reject) => {
      ee.data.authenticateViaPrivateKey(
        serviceAccount,
        () => {
          ee.initialize(
            null,
            null,
            () => {
              console.log('✔ Earth Engine authenticated successfully');
              console.log(`✔ Using project: ${serviceAccount.project_id}`);
              resolve();
            },
            (error) => {
              console.error('❌ Earth Engine initialization failed:', error);
              reject(new Error(`EE initialization error: ${error}`));
            }
          );
        },
        (error) => {
          console.error('❌ Earth Engine authentication failed:', error);
          reject(new Error(`EE authentication error: ${error}`));
        }
      );
    });
  } catch (error) {
    console.error('❌ Error in authenticate function:', error.message);
    throw error;
  }
}

module.exports = authenticate;
