# CampusMate AI — UI Redesign

This version preserves the existing Gemini backend and CampusMate knowledge base while moving the application shell to a React + Streamlit Components v2 frontend.

## Frontend stack

- React + TypeScript + Vite
- Streamlit Components v2 bridge
- Motion for interaction/entrance animations
- shadcn/ui-compatible component structure and design tokens
- Lucide icons
- Responsive light/dark UI
- Reduced-motion accessibility support

## Setup

1. Install Python dependencies:

```bash
pip install -r requirements.txt
```

2. Install frontend dependencies:

```bash
cd campusmate_ui/frontend
npm install
npm run build
```

3. Return to the project root and run:

```bash
streamlit run app.py
```

The Gemini secret remains `GEMINI_API_KEY` in Streamlit Secrets.

## Important

The `knowledge_base.py` file is copied from the existing `KNOWLEDGE_BASE` without changing its content. `backend.py` preserves the existing model name, conversation window, system instruction, output-token limit, and 503 retry behavior.
