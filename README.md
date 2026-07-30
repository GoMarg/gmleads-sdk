# @gomarg/sdk

GmLeads SDK - Identify website visitors, qualify leads, and route to Slack.

## Installation

```bash
npm install @gomarg/sdk
```

## Quick Start (Vanilla JS/TS)

```typescript
import { GmLeads } from '@gomarg/sdk';

GmLeads.init({
  key: '<YOUR_EMBED_KEY>'
});
```

## Browser (HTML Script Tag)

```html
<script src="https://gmleads-widget-production.pages.dev/widget.js" data-key="<YOUR_EMBED_KEY>" async></script>
```

## React Usage

If you're using React, it's best to initialize the SDK at the root of your application (like `App.tsx` or `index.tsx`). We provide a `/react` export that contains TypeScript types if needed, though the core initialization works natively.

```tsx
import { useEffect } from 'react';
import { GmLeads } from '@gomarg/sdk';

export function App() {
  useEffect(() => {
    GmLeads.init({
      key: '<YOUR_EMBED_KEY>',
      accentColor: '#3b82f6'
    });

    return () => {
      GmLeads.destroy();
    };
  }, []);

  return <div>Your App Content</div>;
}
```

## Next.js Usage

For Next.js App Router (`app/layout.tsx`), create a Client Component to initialize the SDK and inject it into your root layout.

**1. Create an Initializer Component:**
```tsx
// components/GmLeadsInitializer.tsx
'use client';

import { useEffect } from 'react';
import { GmLeads } from '@gomarg/sdk';

export function GmLeadsInitializer() {
  useEffect(() => {
    GmLeads.init({ key: '<YOUR_EMBED_KEY>' });
    return () => GmLeads.destroy();
  }, []);

  return null;
}
```

**2. Inject into Root Layout:**
```tsx
// app/layout.tsx
import { GmLeadsInitializer } from '@/components/GmLeadsInitializer';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <GmLeadsInitializer />
        {children}
      </body>
    </html>
  );
}
```

## API

### `GmLeads.init(config)`

Initialize the SDK with your embed key.

```typescript
GmLeads.init({
  key: string;
  accentColor?: string;
  widgetUrl?: string;  // Override for dev/staging only
});
```

### `GmLeads.destroy()`

Clean up the SDK.

```typescript
GmLeads.destroy();
```

### `GmLeads.version`

Current SDK version.

```typescript
console.log(GmLeads.version); // '3.0.0'
```

## License

MIT