interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  accentColor: string; // hex color
  change?: string; // e.g., "+12% from last month"
}

export function StatsCard({ title, value, icon, accentColor, change }: StatsCardProps) {
  return (
    <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <div 
              className="p-2 md:p-3 rounded-lg"
              style={{ 
                backgroundColor: `${accentColor}1A`, // 10% opacity
              }}
            >
              <div style={{ color: accentColor }}>
                {icon}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-[#697386] mb-1">{title}</p>
              <p className="text-2xl md:text-3xl font-bold text-[#0A2540]">{value}</p>
              {change && (
                <p className="text-xs text-[#697386] mt-1">{change}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}