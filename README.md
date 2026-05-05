# Joker API Application

A React-based joke fetching application that displays random jokes from the Official Joke API. Built with React, Vite, and Tailwind CSS for a clean, responsive interface.

## Features

- 😂 Random joke fetching
- 📱 Responsive design with Tailwind CSS
- ⚡ Fast performance with Vite
- 🎯 Simple one-click joke retrieval
- 🔄 Auto-load joke on component mount
- 💬 Display joke setup and punchline

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

---

## Components Documentation

### Joker.jsx

A component that fetches and displays random jokes from the Official Joke API.

**Purpose:** Main component that handles joke fetching, state management, and UI rendering for displaying jokes with setup and punchline.

**Props:** None

**State:**
- `joke`: Object containing joke data
  - `setUp`: string - The setup/question part of the joke
  - `punchline`: string - The punchline/answer part of the joke

**Usage:**
```jsx
import Joker from './Joker';

function App() {
  return <Joker />;
}

export default App;
```

**API Integration:**
- Endpoint: `https://official-joke-api.appspot.com/random_joke`
- Method: GET
- Response Format:
```javascript
{
  setup: "Why did the chicken cross the road?",
  punchline: "To get to the other side",
  type: "general",
  id: 123
}
```

**Component Features:**

1. **Auto-Load Joke**
   - Fetches a joke automatically when component mounts using `useEffect`
   - Ensures user sees a joke immediately

2. **Get New Joke**
   - Button click triggers fetching a new random joke
   - Updates state with fresh joke data

3. **Error Handling**
   - Console logs any fetch errors
   - Graceful error handling prevents crashes

4. **Responsive UI**
   - Centered flexbox layout
   - Mobile-friendly design
   - Tailwind CSS styling

**Internal Methods:**

1. **getNewJoke()**
   ```javascript
   // Fetches a new joke from API
   // Updates joke state with setup and punchline
   // Logs errors to console if fetch fails
   ```

2. **getFirstTimeJoke()**
   ```javascript
   // Similar to getNewJoke()
   // Called on component mount via useEffect
   // Initializes component with first joke
   ```

3. **handleClick()**
   ```javascript
   // Event handler for "Get Joke" button
   // Calls getNewJoke() to fetch new joke
   ```

**Hooks Used:**
- `useState`: Manages joke state
- `useEffect`: Handles initial joke fetch on mount

**Styling Details:**
- Container: Full height/width flexbox with centered alignment
- Title: Large white bold text (text-2xl)
- Joke Card: 
  - Width: 300px
  - Background: Light gray (bg-gray-200)
  - Padding: 1rem
  - Border radius: Medium (rounded-lg)
  - Text color: Black
  - Gap between elements: 0.5rem
- Button:
  - Background: Blue (bg-blue-400)
  - Padding: 1rem horizontal, 0.75rem vertical
  - Text: White
  - Border radius: Medium (rounded-lg)
  - Cursor: Pointer
  - Hover-ready styling

**Example Flow:**

1. Component mounts
2. `useEffect` calls `getFirstTimeJoke()`
3. API request to Official Joke API
4. Response received and parsed
5. Joke state updated with setup and punchline
6. Component renders with joke displayed
7. User clicks "Get Joke" button
8. `handleClick` → `getNewJoke()` → New joke fetched and displayed

---

## Joke Object Structure

```javascript
{
  setUp: string,        // The question/setup part of joke
  punchline: string     // The answer/punchline part of joke
}
```

## Error Handling

The component includes try-catch error handling:
- Network errors are logged to console
- Failed requests don't crash the application
- User can still click button to retry

## Technologies Used

- **React**: UI library with hooks
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **Fetch API**: HTTP requests to joke API
- **ESLint**: Code quality

## External APIs

- **Official Joke API**: Free joke API
  - URL: `https://official-joke-api.appspot.com/random_joke`
  - Rate Limit: Not specified (generally permissive)
  - Authentication: Not required

## Project Structure

```
src/
├── Joker.jsx        # Main joke component
└── App.css         # Styles
```

## Performance Notes

- Initial load time depends on API response
- Subsequent jokes load instantly (cached by browser/API)
- No heavy dependencies or imports
- Lightweight and optimized for fast rendering
