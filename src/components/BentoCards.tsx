import { DollarSign,CalendarCheck2, CircleCheck,FileText, TrendingUp, Banknote } from "lucide-react";

const bentoCards = [
    {
        title: "TOTAL PERMIT",
        value: "1,284",
        progress: 75,
        change: {
            text: "12.5%+ "
        },
        icon: FileText,
        color: "bg-primary/10",
        textColor: "text-primary",
        changeColor: "text-emerald-600",
    },
    {
        title: "PENDING APPROVALS",
        value: "142",
        description: "Requests immediate officer review",
        change: {
            text: "Critical",
        },
        icon: CalendarCheck2 ,
        color: "bg-secondary/10",
        textColor: "text-error",
        changeColor: "text-amber-600",
    },
    {
        title: "COMPLETED",
        value: "896",
        description: "Permits closed in current cycle",
        change: {
            text: "84% Rate",
        },
        icon: CircleCheck,
        color: "bg-error/10",
        textColor: "text-grey-700",
        changeColor: "text-blue-600",
    },
    {
        title: "REVENUE",
        value: "$42,500",
        description: "Processsing and filiing from",
        change: {
            icon: TrendingUp
        },
        icon: Banknote,
        color: "bg-primary/10",
        textColor: "text-primary",
        changeColor: "text-emerald-600",
    },
]

export default function Bentocard() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {bentoCards.map((card, index) => {
                const Icon = card.icon;
                const ChangeIcon = card.change?.icon;
                return (
                    <div key={index}
                        className="bg-surface-container-lowest p-6 rounded-xl ring-1 ring-outline-variant/10 shadow-sm transition-all hover:ring-primary/20 hover:shadow-xl duration-300 group">
                        <div className=" flex items-start justify-between mb-5">
                            <div className={`w-12 item h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${card.color} ${card.textColor}`}>
                                <Icon size={24} />
                            </div>
                            <div className="flex items-end mb-6 ">
                                <span className={`text-xs font-bold bg-green-50 px-2 py-1 rounded-full ${card.changeColor} `}>
                                     {card.change.icon && <card.change.icon size={14} />}
                                     {card.change.text}
                                </span>

                            </div>
                        </div>
                        <p className="text-xs mt-4 font-bold uppercase tracking-widest text-on-surface-variant mb-1">{card.title}</p>
                        <h3 className="text-3xl font-extrabold text-on-surface tabular-nums">{card.value}</h3>
                        <h3>
                            {card.progress !== undefined ? (
  // ✅ FIRST CARD → PROGRESS BAR
  <div className="mt-4">

    <div className="w-full mt-7 h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full  bg-primary rounded-full transition-all duration-500"
        style={{ width: `${card.progress}%` }}
      />
    </div>

  </div>
) : (
  // ✅ OTHER CARDS → TEXT
  <p className="text-xs mt-4 font-medium text-on-surface-variant">
    {card.description}
  </p>
)}
                        </h3>






                    </div>
                );
            })}
        </div>



    )
}
