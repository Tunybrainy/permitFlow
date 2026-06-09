import Heading from "../components/Heading.tsx"
import Bentocard from "../components/BentoCards.tsx";
import { PermitTrendsChart } from "../components/ActivityChart.tsx";
//import TopNavBar from "../components/TopBar"

import { Calendar, Download } from "lucide-react";
import { Activity } from "react";
import { LiveActivity } from "../components/LiveActivity.tsx";
import { PermitLedger } from "../components/PermitsLedger.tsx";


export default function DashboardPage() {
    return (
        <section>
            <Heading

                title="Overview"
                description="System-wide permit processing and revenue analytics."
            >
                <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant/30 text-sm font-semibold rounded-lg flex items-center gap-2 hover:bg-surface-container-low transition-colors">

                <Calendar size={18} />
                    Last 30 Days
                </button>
                <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-container transition-all">
                <Download size={18}/>
                  Export Report
                  </button>

            </Heading>

            <Bentocard />

            <div className="flex flex-row gap-6">
                <div className="flex-1">
                    <PermitTrendsChart />
                </div>

                {/* The wrapper div handles the layout/styling changes */}
                <div className="w-80 shrink-0">
                    <LiveActivity />
                </div>
            </div>
            <PermitLedger />




        </section>
    )
}
