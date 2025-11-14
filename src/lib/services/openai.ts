// Compatibility wrapper to satisfy imports of '@/lib/services/openai'
// Re-exports the optimized OpenAI service instance.
import { optimizedOpenAIService } from './optimized-openai';

export const openaiService = optimizedOpenAIService;

export type { ChatMessage, ImmigrationContext } from './optimized-openai';

