## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── AddTodo/         # Add new todo form
│   ├── Layout/          # Main app layout
│   ├── TodoList/        # Todo items list
├── context/             # React context providers
├── styles/              # Global styles and design tokens
└── types/               # TypeScript type definitions
```

## Styling

The app uses vanilla-extract for styling, providing:

- Type-safe CSS-in-TypeScript
- Atomic CSS classes
- Design token system
- Consistent theming

## State Management

Uses React Context API for simple, centralized state management:

- Todo CRUD operations
- Optimistic updates
- Type-safe actions

```

```
