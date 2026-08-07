// src/components/CardHeader.tsx
import React from 'react';

interface Props {
  title: string;
  actions?: React.ReactNode;
}

export default function CardHeader({ title, actions  }: Props) {
  return (
    <div className="flex items-center justify-between py-4 px-6 bg-tertiary-container-lowest rounded-t-lg">
      <h3 className="text-sm font-semibold text-primary">{title}</h3>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}