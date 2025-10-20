# AI Chatbot Integration Guide

## Component: AIChatbotFAB

### Location
`frontend/src/components/AIChatbotFAB.jsx`

### Features

#### 1. Floating Action Button (FAB)
- **Position:** Fixed at bottom-right corner (16px from edges)
- **Design:** 
  - 64x64px circular button
  - Gradient background: `from-indigo-500 to-purple-600`
  - Brain icon (lucide-react)
  - Green pulse indicator (animated)
- **Accessibility:**
  - Tooltip on hover
  - ARIA label
  - Keyboard accessible

#### 2. Chat Modal
- **Dimensions:** 
  - Width: 384px (24rem)
  - Max width: calc(100vw - 3rem) for mobile
  - Height: Auto
- **Sections:**
  - Header with title and close button
  - Message area (384px height, scrollable)
  - Input area with send button

### Current Implementation (Demo Mode)

```javascript
const handleSend = () => {
  if (!input.trim()) return;
  
  // Add user message
  const newMessages = [...messages, { role: 'user', content: input }];
  setMessages(newMessages);
  setInput('');
  
  // Simulate AI response (replace with actual API call)
  setTimeout(() => {
    setMessages([
      ...newMessages,
      {
        role: 'assistant',
        content: 'I\'m here to help! (This is a demo response. Connect to your AI backend for real-time assistance.)'
      }
    ]);
  }, 1000);
};
```

### Integration Steps

#### Step 1: Set Up AI Backend Endpoint

Create an API route: `frontend/src/app/api/ai-chat/route.js`

```javascript
import { NextResponse } from 'next/server';

export async function POST(request) {
  const { messages } = await request.json();
  
  try {
    // Call your AI service (OpenAI, Azure OpenAI, etc.)
    const response = await fetch('YOUR_AI_ENDPOINT', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.AI_API_KEY}`
      },
      body: JSON.stringify({
        messages: messages,
        model: 'gpt-4', // or your preferred model
        temperature: 0.7,
        max_tokens: 500
      })
    });
    
    const data = await response.json();
    return NextResponse.json({ message: data.choices[0].message.content });
  } catch (error) {
    return NextResponse.json(
      { error: 'AI service error' },
      { status: 500 }
    );
  }
}
```

#### Step 2: Update AIChatbotFAB Component

Replace the `handleSend` function:

```javascript
const handleSend = async () => {
  if (!input.trim()) return;
  
  // Add user message
  const newMessages = [...messages, { role: 'user', content: input }];
  setMessages(newMessages);
  setInput('');
  
  // Add "thinking" indicator
  setMessages([...newMessages, { role: 'assistant', content: '...' }]);
  
  try {
    // Call your AI API
    const response = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages })
    });
    
    const data = await response.json();
    
    // Replace thinking indicator with actual response
    setMessages([
      ...newMessages,
      { role: 'assistant', content: data.message }
    ]);
  } catch (error) {
    // Handle error
    setMessages([
      ...newMessages,
      { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }
    ]);
  }
};
```

#### Step 3: Environment Variables

Add to `.env.local`:

```bash
AI_API_KEY=your_api_key_here
AI_ENDPOINT=https://api.openai.com/v1/chat/completions
# or for Azure OpenAI:
# AI_ENDPOINT=https://your-resource.openai.azure.com/openai/deployments/your-deployment/chat/completions?api-version=2024-02-15-preview
```

### Advanced Features to Add

#### 1. Context-Aware Responses

Pass student context to AI:

```javascript
const studentContext = {
  userId: clerkUser?.id,
  currentCourse: 'Data Structures',
  recentTopics: ['Arrays', 'Linked Lists'],
  knowledgeGaps: ['Big O Notation', 'Hash Tables'],
  lastQuizScore: 68
};

// Include in AI request
body: JSON.stringify({ 
  messages: newMessages,
  context: studentContext 
})
```

#### 2. Typing Indicator

```javascript
const [isTyping, setIsTyping] = useState(false);

// In message area:
{isTyping && (
  <div className="flex justify-start">
    <div className="bg-white dark:bg-neutral-900 border px-4 py-2 rounded-lg">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75" />
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150" />
      </div>
    </div>
  </div>
)}
```

#### 3. Message Persistence

```javascript
// Save to localStorage
useEffect(() => {
  localStorage.setItem('chat-history', JSON.stringify(messages));
}, [messages]);

// Load on mount
useEffect(() => {
  const saved = localStorage.getItem('chat-history');
  if (saved) {
    setMessages(JSON.parse(saved));
  }
}, []);
```

#### 4. Suggested Questions

```javascript
const suggestedQuestions = [
  "Explain Big O Notation",
  "Help with Data Structures homework",
  "What's the difference between Stack and Queue?",
  "Quiz me on Linked Lists"
];

// In chat modal:
{messages.length === 1 && (
  <div className="space-y-2">
    <p className="text-xs text-foreground/60">Try asking:</p>
    {suggestedQuestions.map((q, i) => (
      <button
        key={i}
        onClick={() => setInput(q)}
        className="text-left w-full p-2 text-xs border rounded hover:bg-gray-50"
      >
        {q}
      </button>
    ))}
  </div>
)}
```

### Testing Checklist

- [ ] FAB visible and clickable on all screen sizes
- [ ] Chat modal opens/closes smoothly
- [ ] Messages display correctly
- [ ] Input accepts keyboard input
- [ ] Enter key sends message
- [ ] Scroll works in message area
- [ ] AI responses display properly
- [ ] Error handling works
- [ ] Mobile responsive
- [ ] Dark mode support
- [ ] Accessibility (keyboard navigation, screen readers)

### Performance Considerations

1. **Rate Limiting:** Implement rate limiting on API route
2. **Message Length:** Limit input to reasonable character count
3. **History Management:** Clear old messages after certain count
4. **API Timeout:** Add timeout handling for slow responses
5. **Caching:** Cache common responses

### Security

1. **Input Sanitization:** Validate and sanitize user input
2. **API Key Protection:** Never expose API keys client-side
3. **Rate Limiting:** Prevent abuse
4. **Content Filtering:** Filter inappropriate content
5. **User Authentication:** Verify user is logged in

### Customization Options

```javascript
// Theme colors
const theme = {
  primary: 'from-indigo-500 to-purple-600',
  secondary: 'from-orange-400 to-pink-500',
  // ... more colors
};

// Position options
const position = {
  bottom: '24px',
  right: '24px',
  // Can be changed to left, top, etc.
};

// Size options
const size = {
  fab: '64px',
  modal: '384px',
  messageArea: '384px'
};
```

---

## Quick Start Example

Minimal working example with OpenAI:

```javascript
// In AIChatbotFAB.jsx
const handleSend = async () => {
  if (!input.trim()) return;
  
  const newMessages = [...messages, { role: 'user', content: input }];
  setMessages(newMessages);
  setInput('');
  
  const response = await fetch('/api/ai-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: newMessages })
  });
  
  const { message } = await response.json();
  setMessages([...newMessages, { role: 'assistant', content: message }]);
};
```

```javascript
// In api/ai-chat/route.js
export async function POST(request) {
  const { messages } = await request.json();
  
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: messages
    })
  });
  
  const data = await response.json();
  return NextResponse.json({ message: data.choices[0].message.content });
}
```

That's it! Your AI chatbot is ready to provide real-time help to students! 🚀
