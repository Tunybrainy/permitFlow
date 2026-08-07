// src/components/CardBody.tsx
import React from 'react';

export default function CardBody({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-4 sm:p-6">
      {children}
    </div>
  );
}
