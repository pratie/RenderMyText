#!/usr/bin/env node

require('dotenv').config({ path: '.env.local' });

console.log('Environment check:');
console.log('TURSO_DATABASE_URL:', process.env.TURSO_DATABASE_URL);
console.log('TURSO_AUTH_TOKEN length:', process.env.TURSO_AUTH_TOKEN?.length);

// Import Prisma client
const { PrismaClient } = require('../app/generated/prisma/client');
const { PrismaLibSQL } = require('@prisma/adapter-libsql');
const { createClient } = require('@libsql/client');

async function testPrisma() {
  try {
    console.log('🔄 Testing Prisma with Turso...');
    
    // Create LibSQL client
    const libsql = createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
    
    // Create Prisma adapter
    const adapter = new PrismaLibSQL(libsql);
    
    // Create Prisma client with adapter
    const prisma = new PrismaClient({ adapter });
    
    // Test basic query
    const userCount = await prisma.user.count();
    console.log('✅ User count:', userCount);
    
    console.log('✅ Prisma + Turso connection successful!');
    
    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ Prisma + Turso test failed:', error.message);
    process.exit(1);
  }
}

testPrisma();