'use client';

import { useState } from 'react';
import Button from '@/components/Button';
import { useRole } from '@/contexts/RoleContext';

const SUGGESTED_PROMPTS = [
  'How do I request leave?',
  'Who is on leave this week?',
  'Summarize top candidates for the Frontend role',
  'What documents do I need for onboarding?',
];

const DEMO_RESPONSES: Record<string, string> = {
  'how do i request leave?': 'Go to Leave → click "Request Leave" → choose type, dates, and reason → Submit. Your manager will be notified for approval.',
  'who is on leave this week?': 'Based on current data: Priya Sharma and Amit Patel are on leave this week. Check the Dashboard or Leave page for the full list.',
  'summarize top candidates for the frontend role': 'From the Hiring list, the top-scored candidates are: 1) Neha Singh (AI 9/10 – Strong Hire), 2) Vikram Rao (AI 8/10 – Hire). Open Hiring to see full AI analysis.',
  'what documents do i need for onboarding?': 'Typically: ID proof, offer letter (signed), bank details, and policy acknowledgments. All can be uploaded under Documents.',
};

function getDemoResponse(query: string): string {
  const key = Object.keys(DEMO_RESPONSES).find(
    (k) => query.toLowerCase().includes(k) || k.includes(query.toLowerCase().slice(0, 20))
  );
  if (key) return DEMO_RESPONSES[key];
  return 'This is a demo. Connect a real AI backend (e.g. OpenAI, Gemini) to get live answers. Try: "How do I request leave?" or "Who is on leave this week?"';
}

export default function AIAssistantPage() {
  const { currentRole } = useRole();
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      const reply = getDemoResponse(trimmed);
      setMessages((m) => [...m, { role: 'assistant', text: reply }]);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-neutral-900">AI Assistant</h1>
        <p className="text-sm text-outline mt-1">
          Ask questions about leave, hiring, documents, or policies. Demo mode — connect an AI API for real answers.
        </p>
      </div>

      <div className="md-card-elevated rounded-md-lg overflow-hidden flex flex-col" style={{ minHeight: '420px' }}>
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-containerHigh/30">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-outline mb-4">Try a suggested question:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="px-3 py-2 text-xs font-medium rounded-md-sm bg-primary-container text-primary-onContainer hover:bg-primary-container/80 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-md-lg px-4 py-2.5 text-sm ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-on'
                    : 'bg-surface-container text-neutral-800 border border-outline-variant'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-md-lg px-4 py-2.5 text-sm bg-surface-container text-outline">
                Thinking...
              </div>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-outline-variant bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about leave, hiring, documents..."
              className="flex-1 px-4 py-2.5 text-sm rounded-md-sm border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            <Button type="submit" disabled={loading}>
              Send
            </Button>
          </form>
        </div>
      </div>

      <p className="mt-4 text-xs text-outline">
        Role: {currentRole}. AI responses are simulated. Integrate with OpenAI, Gemini, or your backend for production.
      </p>
    </div>
  );
}
