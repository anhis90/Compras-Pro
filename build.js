const fs = require('fs');

const supabaseUrl = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

const configContent = `
const CONFIG = {
    SUPABASE_URL: '${supabaseUrl}',
    SUPABASE_ANON_KEY: '${supabaseKey}'
};

export default CONFIG;
`;

fs.writeFileSync('./config.js', configContent);
console.log('config.js generated successfully');
