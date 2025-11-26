import React, { useState, forwardRef, useImperativeHandle, useRef, useEffect } from 'react';
import { MessageCircle, X, Mic, Send, Globe } from 'lucide-react';
import { samplePrompts } from '../data/mockData';
import { generateAIResponse } from '../services/aiChat';

const ChatWidget = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('EN');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const languages = { EN: 'English', HI: 'हिंदी', PA: 'ਪੰਜਾਬੀ' };

  const handleSend = async (message = input) => {
    if (!message.trim()) return;
    
    const userMessage = message.trim();
    setInput('');
    
    // Add user message immediately
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    
    // Show loading state
    setIsLoading(true);
    setMessages(prev => [...prev, { type: 'bot', content: 'Thinking...', isLoading: true }]);
    
    try {
      // Generate AI response
      const aiResponse = await generateAIResponse(userMessage);
      
      // Remove loading message and add actual response
      setMessages(prev => {
        const withoutLoading = prev.filter(msg => !msg.isLoading);
        return [...withoutLoading, {
          type: 'bot',
          content: aiResponse.content,
          source: aiResponse.source
        }];
      });
    } catch (error) {
      console.error('Error generating AI response:', error);
      setMessages(prev => {
        const withoutLoading = prev.filter(msg => !msg.isLoading);
        return [...withoutLoading, {
          type: 'bot',
          content: 'Sorry, I encountered an error. Please try again or rephrase your question.',
          source: 'CarrerVault AI'
        }];
      });
    } finally {
      setIsLoading(false);
    }
  };

  useImperativeHandle(ref, () => ({
    openChat: () => setIsOpen(true)
  }));

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.lang = language === 'HI' ? 'hi-IN' : language === 'PA' ? 'pa-IN' : 'en-IN';
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
      };
      recognition.start();
    }
  };

  return (
    <>
      {/* Chat Bubble */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all z-50 ${isOpen ? 'hidden' : 'flex'} items-center justify-center`}
        aria-label="Open chat"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-midnight-900/95 text-white rounded-2xl shadow-2xl border border-white/10 backdrop-blur-lg z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-t-2xl">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} />
              <span className="font-semibold">CarrerVault AI</span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="text-xs bg-white/10 text-white border border-white/20 rounded px-2 py-1"
                aria-label="Select language"
              >
                {Object.entries(languages).map(([code, name]) => (
                  <option key={code} value={code}>{code}</option>
                ))}
              </select>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-1 rounded"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white/5">
            {messages.length === 0 ? (
              <div className="space-y-2">
                <p className="text-sm text-white/60 mb-3">Try asking:</p>
                {samplePrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(prompt)}
                    className="block w-full text-left text-xs bg-white/10 hover:bg-white/20 p-2 rounded transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div key={idx} className={`${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block p-2 rounded-lg max-w-xs text-sm whitespace-pre-wrap ${
                    msg.type === 'user' 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-white/10 text-white'
                  }`}>
                    {msg.isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-pulse">Thinking...</div>
                        <div className="flex gap-1">
                          <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {msg.content}
                        {msg.source && (
                          <div className="mt-1 text-xs opacity-80">
                            <span className="bg-accent-500/20 text-accent-200 px-1 rounded">
                              Source: {msg.source}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask CarrerVault..."
                className="flex-1 text-sm bg-white/5 border border-white/10 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400 text-white placeholder:text-white/40"
                aria-label="Chat input"
              />
              <button
                onClick={startVoiceRecognition}
                className={`p-2 rounded-lg transition-colors ${
                  isListening ? 'bg-red-500 text-white' : 'bg-white/10 hover:bg-white/20'
                }`}
                aria-label="Voice input"
              >
                <Mic size={16} />
              </button>
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

export default ChatWidget;