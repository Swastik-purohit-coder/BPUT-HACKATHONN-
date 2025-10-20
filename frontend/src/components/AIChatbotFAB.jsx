"use client";
import { useState } from 'react';
import { MessageCircle, X, Send, Brain } from 'lucide-react';
import { Button } from '@/student/components/ui/button';
import { Card, CardContent } from '@/student/components/ui/card';
import { useI18n } from '@/i18n/useI18n';

export default function AIChatbotFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m Gyan-Bot, your AI learning assistant. Ask me anything about your engineering courses!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useI18n();

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    
    // Add user message immediately
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    
    // Add typing indicator
    setMessages([...newMessages, { role: 'assistant', content: '...' }]);
    
    try {
      // Call the Gemini API through our backend route
  console.log('Calling AI API at:', '/api/ai-chat');
  const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMessage,
          conversationHistory: newMessages.slice(-6) // Send last 3 exchanges for context
        })
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Server sent back non-JSON response:', errorText);
        throw new Error('Failed to get response from AI');
      }
      
      const data = await response.json();
      
      // Replace typing indicator with actual response
      setMessages([
        ...newMessages,
        { role: 'assistant', content: data.message }
      ]);
    } catch (error) {
      console.error('Error calling AI API:', error);
      
      // Replace typing indicator with error message
      setMessages([
        ...newMessages,
        { 
          role: 'assistant', 
          content: `Sorry, I encountered an error: ${error.message}. Please try again.` 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
          aria-label={typeof t.aiChatbot?.tooltip === 'function' ? t.aiChatbot.tooltip() : (t.aiChatbot?.tooltip || 'Gyan-Bot: AI Real-Time Help')}
          title={typeof t.aiChatbot?.tooltip === 'function' ? t.aiChatbot.tooltip() : (t.aiChatbot?.tooltip || 'Gyan-Bot: AI Real-Time Help')}
        >
          <Brain className="w-7 h-7 group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
        </button>
      )}

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] max-h-[calc(100vh-8rem)]">
          <Card className="shadow-2xl flex flex-col max-h-full">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">{typeof t.aiChatbot?.title === 'function' ? t.aiChatbot.title() : (t.aiChatbot?.title || 'Gyan-Bot AI Assistant')}</h3>
                  <p className="text-xs opacity-90">Real-time AI Help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-1 rounded-full transition-colors"
                aria-label={typeof t.aiChatbot?.close === 'function' ? t.aiChatbot.close() : (t.aiChatbot?.close || 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <CardContent className="p-4 h-80 overflow-y-auto space-y-3 bg-gray-50 dark:bg-neutral-950 flex-1">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-indigo-500 text-white'
                        : 'bg-white dark:bg-neutral-900 border'
                    }`}
                    style={msg.role === 'assistant' ? { color: 'white' } : {}}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </CardContent>

            {/* Input */}
            <div className="p-4 border-t bg-white dark:bg-neutral-900">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={typeof t.aiChatbot?.placeholder === 'function' ? t.aiChatbot.placeholder() : (t.aiChatbot?.placeholder || 'Ask me anything about your engineering courses...')}
                  className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white dark:bg-neutral-800 text-foreground"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSend}
                  size="sm"
                  className="bg-indigo-500 hover:bg-indigo-600"
                  disabled={isLoading || !input.trim()}
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Powered by Gyanaratna AI • Real-time feedback for affordable devices
              </p>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
