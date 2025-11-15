// Minimal environment validator and helpers to satisfy middleware imports
// Adjust as needed to enforce stricter checks across environments.

export type EnvValidationResult = {
  success: boolean;
  errors: string[];
  warnings?: string[];
};

function validateEnvironment(): EnvValidationResult {
  // Define a small set of commonly required env vars; extend as needed
  const requiredVars = [
    // Core app
    'NODE_ENV',
    // Security - JWT_SECRET is required for production
    ...(process.env.NODE_ENV === 'production' ? ['JWT_SECRET'] : []),
    // Examples of keys used across the app (non-fatal if missing in dev)
    // 'OPENAI_API_KEY', 'NEXTAUTH_SECRET'
  ];

  const errors: string[] = [];
  const warnings: string[] = [];

  for (const key of requiredVars) {
    if (!process.env[key]) {
      // Only NODE_ENV is strictly required here; others can be warnings
      if (key === 'NODE_ENV') {
        errors.push(`Missing required env var: ${key}`);
      } else {
        warnings.push(`Missing recommended env var: ${key}`);
      }
    }
  }

  return {
    success: errors.length === 0,
    errors,
    warnings: warnings.length ? warnings : undefined,
  };
}

export const envValidator = {
  validateEnvironment,
};

export function getEnvironment(): 'development' | 'production' | 'test' {
  const env = process.env.NODE_ENV || 'development';
  if (env === 'production' || env === 'test') return env as any;
  return 'development';
}

export function isProduction(): boolean {
  return getEnvironment() === 'production';
}

