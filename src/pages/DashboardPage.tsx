import Heading from "../components/ui/Heading.tsx"
import Bentocard from "../components/ui/BentoCards.tsx";
import { PermitTrendsChart } from "../components/ui/ActivityChart.tsx";
import { Calendar, Download } from "lucide-react";
import { LiveActivity } from "../components/ui/LiveActivity.tsx";
import { PermitLedger } from "../components/PermitPage/PermitsLedger.tsx";
import data from "../data/data.json";
import { useNavigate } from "react-router-dom";
import type { Permit } from "../types";

const typedPermitsData = data.permits as Permit[];

export default function DashboardPage() {
  const navigate = useNavigate();
    return (
        <section>
            <Heading

                title="Overview"
                description="System-wide permit processing and revenue analytics."
            >
                <button className=" px-4 py-2 bg-surface-container-lowest border border-outline-variant/30 text-sm font-semibold rounded-lg flex items-center gap-2 hover:bg-surface-container-low transition-colors">

                <Calendar size={18} />
                    Last 30 Days
                </button>
                <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-container transition-all">
                <Download size={18}/>
                  Export Report
                  </button>

            </Heading> 
           


            <Bentocard />

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 min-w-0">
                    <PermitTrendsChart />
                </div>

                <div className="w-full lg:w-80 shrink-0">
                    <LiveActivity />
                </div>
            </div>
            <PermitLedger
              permitsData={typedPermitsData}
              maxItems={5}
              title="Recent Permits"
              footer={
                <div className="p-4 bg-surface-container-low/20 border-t border-slate-50 flex justify-center">
                  <button
                    type="button"
                    className="text-sm font-bold text-primary hover:text-primary-container transition-colors"
                    onClick={() => navigate('/permits')}
                  >
                    View Entire Database
                  </button>

                  
                </div>
              }
            />




        </section>
    )
}
