
import {
     BookOpen,
     TrendingUp,
     TrendingDown
} from "lucide-react";

const formatCurrency = (amount = 0) => {
     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2
     }).format(Number(amount) || 0);
};

const LedgerSummaryCards = ({ summary = {} }) => {
     const cards = [
          {
               title: "Total Entries",
               value: Number(summary.totalEntries || 0).toLocaleString("en-IN"),
               icon: BookOpen,
               style: "bg-blue-50 text-blue-600"
          },
          {
               title: "Total Credits",
               value: formatCurrency(summary.totalCredits),
               icon: TrendingUp,
               style: "bg-emerald-50 text-emerald-600"
          },
          {
               title: "Total Debits",
               value: formatCurrency(summary.totalDebits),
               icon: TrendingDown,
               style: "bg-rose-50 text-rose-600"
          }
     ];

     return (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
               {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                         <div
                              key={card.title}
                              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
                         >
                              <div className="flex justify-between items-center">
                                   <div>
                                        <p className="text-sm font-medium text-slate-500">
                                             {card.title}
                                        </p>

                                        <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-800">
                                             {card.value}
                                        </h3>
                                   </div>

                                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.style}`}>
                                        <Icon size={23} />
                                   </div>
                              </div>
                         </div>
                    );
               })}
          </div>
     );
};

export default LedgerSummaryCards;
