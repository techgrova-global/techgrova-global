'use client';

import { useEffect } from 'react';

export default function BodyClassSync({ bodyClass }) {
  useEffect(() => {
    if (bodyClass) {
      document.body.className = bodyClass;
    }
  }, [bodyClass]);

  return null;
}
