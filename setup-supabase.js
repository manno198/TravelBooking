#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 TransportX Supabase Setup\n');

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setupSupabase() {
  try {
    console.log('📋 Please provide your Supabase project credentials:');
    console.log('You can find these in your Supabase dashboard under Settings → API\n');

    const supabaseUrl = await question('Enter your Supabase Project URL (e.g., https://xxx.supabase.co): ');
    const supabaseAnonKey = await question('Enter your Supabase Anon/Public Key: ');

    if (!supabaseUrl || !supabaseAnonKey) {
      console.log('❌ Both URL and Anon Key are required!');
      process.exit(1);
    }

    // Create .env.local file
    const envContent = `# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=${supabaseUrl}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${supabaseAnonKey}
`;

    fs.writeFileSync('.env.local', envContent);

    console.log('\n✅ Environment file created successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Go to your Supabase dashboard');
    console.log('2. Navigate to SQL Editor');
    console.log('3. Run the SQL scripts from scripts/01-create-tables.sql');
    console.log('4. Run the SQL scripts from scripts/02-seed-data.sql');
    console.log('5. Configure Authentication settings');
    console.log('6. Restart your development server: npm run dev');
    console.log('\n📖 For detailed instructions, see SUPABASE_SETUP.md');

  } catch (error) {
    console.error('❌ Error during setup:', error.message);
  } finally {
    rl.close();
  }
}

setupSupabase(); 