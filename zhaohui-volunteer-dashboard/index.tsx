import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts';
import { Users, Clock, Flag, Heart, Phone, Building, Target, Award, Newspaper } from 'lucide-react';
import { CORE_STATS, NEWS_ITEMS, SERVICE_TYPES, MONTHLY_ACTIVITY, PROJECT_INFO, CAPABILITY_DATA, CAROUSEL_IMAGES } from './constants';

const COLORS = ['#fbbf24', '#f59e0b', '#d97706', '#b45309', '#78350f'];

const Card = ({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) => (
  <div className={`glass-panel p-4 flex flex-col rounded-lg relative overflow-hidden ${className}`}>
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-amber-400"></div>
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-amber-400"></div>
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-amber-400"></div>
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-amber-400"></div>
    
    <h3 className="text-amber-400 font-bold text-lg mb-4 flex items-center gap-2 border-b border-white/10 pb-2">
      <Award size={18} />
      {title}
    </h3>
    <div className="flex-1 min-h-0 overflow-hidden relative">
      {children}
    </div>
  </div>
);

const MetricCard = ({ label, value, unit, icon: Icon }: any) => (
  <div className="glass-panel p-4 rounded-lg flex items-center justify-between transform hover:scale-105 transition-transform duration-300">
    <div>
      <p className="text-gray-300 text-sm mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-white text-glow">{value}</span>
        <span className="text-amber-400 text-xs">{unit}</span>
      </div>
    </div>
    <div className="bg-amber-500/20 p-3 rounded-full">
      <Icon className="text-amber-400" size={24} />
    </div>
  </div>
);

const PhotoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full relative rounded-lg overflow-hidden group">
      {CAROUSEL_IMAGES.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={img} alt={`Slide ${idx}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
             <p className="text-white font-medium">朝晖青年志愿者风采展示</p>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-4 right-4 flex gap-2">
        {CAROUSEL_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-amber-400' : 'bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-red-900 via-red-950 to-slate-900 p-4 lg:p-6 text-white overflow-hidden flex flex-col gap-4">
      {/* Header */}
      <header className="relative h-16 mb-4 shrink-0">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
        <h1 className="text-center text-3xl md:text-4xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-500 text-glow py-2">
          朝晖青年志愿者服务团智慧看板
        </h1>
        <div className="absolute top-2 right-4 text-xs text-amber-200/60 font-mono hidden md:block">
          {new Date().toLocaleDateString('zh-CN')}
        </div>
      </header>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
        {CORE_STATS.map((stat, index) => (
          <MetricCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 min-h-0">
        
        {/* Left Column: Charts */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <Card title="服务类型分布" className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SERVICE_TYPES}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {SERVICE_TYPES.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#450a0a', borderColor: '#fbbf24', color: '#fff' }}
                />
                <Legend iconType="circle" verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </Card>
          
          <Card title="团队能力雷达" className="flex-1">
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={CAPABILITY_DATA}>
                  <PolarGrid stroke="#ffffff33" />
                  <PolarAngleAxis dataKey="name" tick={{ fill: '#fbbf24', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="团队能力"
                    dataKey="value"
                    stroke="#fbbf24"
                    fill="#fbbf24"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
          </Card>
        </div>

        {/* Center Column: Hero & Info */}
        <div className="md:col-span-6 flex flex-col gap-4">
          {/* Main Visual/Photos */}
          <Card title="志愿风采" className="h-64 md:h-80 lg:h-96">
            <PhotoCarousel />
          </Card>

          {/* Org Info Table Style */}
          <Card title="基本信息概览" className="flex-1">
            <div className="grid grid-cols-2 gap-4 h-full content-center">
              <div className="bg-white/5 p-4 rounded border border-white/10 flex items-center gap-3">
                <div className="bg-red-900/50 p-2 rounded-full"><Target className="text-amber-400" /></div>
                <div>
                  <div className="text-xs text-gray-400">主要服务对象</div>
                  <div className="font-bold text-amber-100">{PROJECT_INFO.target}</div>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded border border-white/10 flex items-center gap-3">
                <div className="bg-red-900/50 p-2 rounded-full"><Building className="text-amber-400" /></div>
                <div>
                  <div className="text-xs text-gray-400">所在组织单位</div>
                  <div className="font-bold text-amber-100">{PROJECT_INFO.unit}</div>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded border border-white/10 flex items-center gap-3">
                <div className="bg-red-900/50 p-2 rounded-full"><Users className="text-amber-400" /></div>
                <div>
                  <div className="text-xs text-gray-400">团体负责人</div>
                  <div className="font-bold text-amber-100">{PROJECT_INFO.leader}</div>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded border border-white/10 flex items-center gap-3">
                <div className="bg-red-900/50 p-2 rounded-full"><Phone className="text-amber-400" /></div>
                <div>
                  <div className="text-xs text-gray-400">联系电话</div>
                  <div className="font-bold text-amber-100">{PROJECT_INFO.phone}</div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Trends & News */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <Card title="服务趋势 (2025)" className="h-48 md:h-1/3">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_ACTIVITY}>
                <XAxis dataKey="name" tick={{fontSize: 10, fill: '#ccc'}} interval={2} stroke="#ffffff33"/>
                <YAxis hide domain={['dataMin', 'dataMax']}/>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#450a0a', borderColor: '#fbbf24', color: '#fff' }}
                  itemStyle={{ color: '#fbbf24' }}
                />
                <Line type="monotone" dataKey="value" stroke="#fbbf24" strokeWidth={2} dot={{fill: '#fbbf24', r: 2}} activeDot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title="新闻动态" className="flex-1">
             <div className="overflow-hidden h-full relative">
               <div className="absolute inset-0 overflow-y-auto pr-2 custom-scrollbar">
                 <ul className="space-y-3">
                   {NEWS_ITEMS.map((item) => (
                     <li key={item.id} className="border-b border-white/10 pb-2 last:border-0 hover:bg-white/5 transition-colors p-1 rounded">
                       <div className="flex items-start gap-2">
                         <Newspaper size={14} className="mt-1 text-amber-500 shrink-0" />
                         <span className="text-sm text-gray-200 line-clamp-2 leading-relaxed" title={item.title}>
                           {item.title}
                         </span>
                       </div>
                       <div className="text-right mt-1">
                         <span className="text-[10px] bg-amber-900/40 text-amber-300 px-1 rounded border border-amber-900/50">
                           {item.source}
                         </span>
                       </div>
                     </li>
                   ))}
                 </ul>
               </div>
             </div>
          </Card>
        </div>
      </div>
      
      {/* Footer Decoration */}
      <div className="h-1 bg-gradient-to-r from-red-900 via-amber-600 to-red-900 rounded-full shrink-0 opacity-50"></div>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<Dashboard />);
}
