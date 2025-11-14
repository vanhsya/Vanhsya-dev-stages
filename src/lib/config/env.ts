import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().optional(),
  OPENAI_MAX_TOKENS: z.string().optional(),
  OPENAI_TEMPERATURE: z.string().optional(),
  OPENAI_TIMEOUT: z.string().optional(),
  OPENAI_MAX_RETRIES: z.string().optional(),
  OPENAI_CACHE_TTL: z.string().optional(),

  STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
});

const parsed = EnvSchema.safeParse(process.env);

export const ENV = parsed.success ? parsed.data : {} as z.infer<typeof EnvSchema>;

export const isPlaceholderKey = (key?: string) => {
  if (!key) return false;
  return [
    'pk_test_your-stripe-publishable-key',
    'sk_test_your-stripe-secret-key',
    'sk_test_mock_key',
    'pk_test_mock_key',
  ].includes(key);
};

