---
description: Always force Google account picker when using Firebase Google Auth
---

# Google Auth Account Picker

When implementing Google Authentication with Firebase, **always** configure the `GoogleAuthProvider` to prompt the user to select an account. This ensures users can easily switch between Google accounts.

## Required Configuration

```typescript
import { GoogleAuthProvider } from 'firebase/auth';

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });
```

## Rules

1. **Always** set `prompt: 'select_account'` on the `GoogleAuthProvider` instance.
2. This must be done **before** passing the provider to `signInWithPopup()` or `signInWithRedirect()`.
3. Without this setting, Google will auto-select the last used account, preventing users from switching accounts.
