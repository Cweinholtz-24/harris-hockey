---
description: Never use browser-native confirm(), alert(), or prompt() dialogs — always use custom modal components instead.
---

# No Browser Dialogs Rule

## Rule

**NEVER** use `window.confirm()`, `window.alert()`, or `window.prompt()` in any project. These are blocked by many browsers, look inconsistent across platforms, and break the user experience.

## What to Do Instead

Always use a **custom modal component** for confirmations, alerts, and prompts.

### Pattern: ConfirmModal

1. Check if the project already has a `ConfirmModal` component (search `src/components/`)
2. If not, create one with these features:
   - Overlay backdrop with blur
   - Keyboard support (Escape to close)
   - Focus management (auto-focus confirm button)
   - Variants: `danger`, `warning`, `default`
   - Customizable title, message, confirm/cancel labels
   - Body scroll lock when open
3. Use React state to manage modal visibility
4. Wrap returns in React fragments (`<>...</>`) if needed for the modal sibling

### Reference Implementation

See the Alexa Chores App for a working example:

- Component: `src/components/ConfirmModal.tsx`
- CSS: `globals.css` (search for `confirm-modal`)

### Quick Check

Before submitting any code, grep for `confirm(`, `alert(`, and `prompt(` to ensure none slipped through.
