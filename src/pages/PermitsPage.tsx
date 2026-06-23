// ForgotPasswordPage.jsx
// Route-level page component for the ForgotPasswordPage screen


import { Calendar, Download } from "lucide-react";
import Heading from "../components/Heading.tsx";

export default function PermitsPage() {
  return (
    <section className="p-6">
      <Heading
        title="Permits"
        description="Manage and track permit applications efficiently."
      
      
        >

           <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant/30 text-sm font-semibold rounded-lg flex items-center gap-2 hover:bg-surface-container-low transition-colors">

                <Download size={18} />
                    Export CSV
                </button>
        </Heading>
     
    </section>
  )
}
