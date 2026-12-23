import envConfig from '../CONFIG/envCONFIG.js';

class EnvironmentReporter {
  onBegin() {
    console.log('\n========== TEST ENVIRONMENT ==========');
    console.log('Environment :', envConfig.environment);
    console.log('Base URL    :', envConfig.base_URL);
    console.log('Username    :', envConfig.username);
    console.log('Password    :', envConfig.password ? '******' : 'MISSING');
    console.log('======================================\n');
  }
}

export default EnvironmentReporter;
