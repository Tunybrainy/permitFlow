export interface Client {
  id: number;
  name: string;
  industry: string;
  code: string;
  initialsColor: string;
  logoUrl?: string;
  permitCount: number;
  spend: number;      // in dollars
  contact: {
    name: string;
    email: string;
  };
  status: string;
  statusColor: string;  // Tailwind classes
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  color: string;      // e.g. bg-primary
}
