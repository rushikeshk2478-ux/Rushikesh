import dotenv from 'dotenv';
import XLSX from 'xlsx';

// Select environment
const environment = (process.env.TEST_ENV || 'qa').toLowerCase();

// Load environment file
dotenv.config({
  path: `./ENV/.env.${environment}`,
});

// Read Excel file
const workbook = XLSX.readFile('./TESTDATA/credentials.xlsx');

// Select sheet
const sheet = workbook.Sheets['Credentials'];

if (!sheet) {
  throw new Error('Credentials sheet not found');
}

// Convert Excel data into JSON
const data = XLSX.utils.sheet_to_json(sheet);

// Find selected environment
const selectedEnv = data.find(
  (row) => String(row.environment).trim().toLowerCase() === environment,
);

if (!selectedEnv) {
  throw new Error(`Environment ${environment} not found in Excel`);
}

// Export configuration
const envConfig = {
  environment: environment,
  base_URL: selectedEnv.base_url,
  username: selectedEnv.User_name,
  password: selectedEnv.Password,
};

export default envConfig;
