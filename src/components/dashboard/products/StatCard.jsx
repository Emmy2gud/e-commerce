import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

export const StatCard = ({ title, value, change, changeType, icon: Icon, description }) => (
  <Card className="hover:shadow-md transition-all duration-300 border border-slate-100 bg-slate-50 shadow-sm rounded-2xl p-4">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
      <CardTitle className="text-sm flex flex-1 font-medium text-slate-500"><Icon className='w-5 h-5 text-violet-600 mr-2'/> {title}</CardTitle>
     <span className={`text-sm font-semibold ${changeType === "increase" ? "text-green-600" : "text-red-600"}`}>{change}</span>
    </CardHeader>
    <CardContent className="p-0 pt-3">
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      {description && <CardDescription className="text-xs text-slate-400 mt-1">{description}</CardDescription>}
    </CardContent>
  </Card>
)