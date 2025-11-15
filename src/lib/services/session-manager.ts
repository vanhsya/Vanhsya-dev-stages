// Minimal session manager stub for tests
export interface Session {
  id: string;
  userId: string;
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[];
}

const sessions = new Map<string, Session>();

export const sessionManager = {
  async getSession(sessionId: string, userId: string): Promise<Session> {
    let session = sessions.get(sessionId);
    if (!session) {
      session = { id: sessionId, userId, messages: [] };
      sessions.set(sessionId, session);
    }
    return session;
  },
  async addMessage(sessionId: string, _userId: string, message: { role: 'user' | 'assistant' | 'system'; content: string }) {
    const session = sessions.get(sessionId);
    if (!session) return;
    session.messages.push(message);
  },
  getOptimizedContext(sessionId: string) {
    const session = sessions.get(sessionId);
    return session ? session.messages.slice(-10) : [];
  },
  getMemoryStats() {
    return {
      totalSessions: sessions.size,
      totalMessages: Array.from(sessions.values()).reduce((sum, session) => sum + session.messages.length, 0),
      averageMessagesPerSession: sessions.size > 0 ? Array.from(sessions.values()).reduce((sum, session) => sum + session.messages.length, 0) / sessions.size : 0
    };
  },
};

