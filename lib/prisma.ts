import { PrismaClient } from '@/app/generated/prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

const createPrismaClient = () => {
  // Always use Turso for both development and production
  const databaseUrl = process.env.DATABASE_URL;
  
  console.log('Environment check:');
  console.log('- NODE_ENV:', process.env.NODE_ENV);
  console.log('- DATABASE_URL present:', !!databaseUrl);
  console.log('- DATABASE_URL length:', databaseUrl?.length);
  console.log('- DATABASE_URL (first 50 chars):', databaseUrl?.substring(0, 50));
  
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not set');
  }
  
  if (databaseUrl.startsWith('libsql://')) {
    try {
      // Extract token from URL query parameter
      const tokenMatch = databaseUrl.match(/authToken=([^&]+)/);
      const authToken = tokenMatch ? tokenMatch[1] : null;
      
      // Extract base URL (remove query parameters)
      const baseUrl = databaseUrl.split('?')[0];
      
      console.log('Parsed Turso config:');
      console.log('- baseUrl:', baseUrl);
      console.log('- authToken present:', !!authToken);
      console.log('- authToken length:', authToken?.length);
      
      if (!authToken) {
        throw new Error('Auth token missing from DATABASE_URL');
      }
      
      // Test the URL parsing
      try {
        new URL(baseUrl);
        console.log('✓ Base URL is valid');
      } catch (e) {
        throw new Error(`Invalid base URL: ${baseUrl}`);
      }
      
      const adapter = new PrismaLibSQL({ url: baseUrl, authToken });
      console.log('✓ Prisma adapter created successfully (config-based)');
      
      const client = new PrismaClient({
        adapter,
        log:
          process.env.NODE_ENV === 'development'
            ? ['query', 'error', 'warn']
            : ['error'],
      });
      
      console.log('✓ PrismaClient created successfully');
      return client;
    } catch (error) {
      console.error('❌ Error setting up Turso:', error);
      throw error;
    }
  }
  
  // Fallback for local file URLs
  return new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });
};

const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
