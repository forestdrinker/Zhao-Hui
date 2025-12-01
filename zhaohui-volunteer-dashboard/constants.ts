import { NewsItem, ChartData, ProjectInfo, StatMetric } from './types';
import { Users, Clock, Flag, Heart } from 'lucide-react';

// Data from the "Attachment 4" Table
export const CORE_STATS: StatMetric[] = [
  { label: '注册志愿者人数', value: 1203, unit: '人', icon: Users },
  { label: '累计服务时长', value: '14288.5', unit: '小时', icon: Clock },
  { label: '2025年度参与人次', value: 663, unit: '人次', icon: Flag },
  { label: '2025年度服务时长', value: 4267, unit: '小时', icon: Heart },
];

export const PROJECT_INFO: ProjectInfo = {
  leader: '王思娇',
  phone: '18810557688',
  unit: '计算机学院团委',
  target: '中老年人、青少年、儿童',
};

// Data from "Attachment 2" News List
export const NEWS_ITEMS: NewsItem[] = [
  { id: 1, title: '计算机学院“朝晖”青年志愿者团赴西城区图书馆开展电脑培训活动', source: '北京交通大学新闻网' },
  { id: 2, title: '中国科学报专题报道我校计算机学院朝晖青年志愿者服务团', source: '北京交通大学新闻网' },
  { id: 3, title: '【媒体联播】为了孩子 为了梦想——访计算机学院朝晖青年志愿者团', source: '北京交通大学新闻网' },
  { id: 4, title: '计算机学院朝晖青年志愿者团全团大会暨明圆学校赠送锦旗仪式成功举行', source: '北京交通大学新闻网' },
  { id: 5, title: '北交大“朝晖”志愿者服务团爱心活动纪实', source: '凤凰网' },
  { id: 6, title: '计算机学院朝晖志愿者团为聋哑学生举办科技讲座', source: '北京交通大学新闻网' },
  { id: 7, title: '晖手，缘援e站——计算机学院“朝晖”志愿者团外来务工人员计算机培训', source: '北京交通大学新闻网' },
  { id: 8, title: '我校朝晖青年志愿者服务团联合五校开展“关爱残疾人，关注残奥会”系列活动', source: '北京交通大学新闻网' },
];

// Based on checked boxes in the form: Community, Elderly, Care, Event
export const SERVICE_TYPES: ChartData[] = [
  { name: '社区服务', value: 35 },
  { name: '助老服务', value: 25 },
  { name: '关爱服务', value: 25 },
  { name: '赛会服务', value: 15 },
];

// Mock data for monthly trends based on "17 projects"
export const MONTHLY_ACTIVITY: ChartData[] = [
  { name: '1月', value: 120 },
  { name: '2月', value: 132 },
  { name: '3月', value: 301 },
  { name: '4月', value: 234 },
  { name: '5月', value: 290 },
  { name: '6月', value: 430 },
  { name: '7月', value: 320 },
  { name: '8月', value: 150 },
  { name: '9月', value: 450 },
  { name: '10月', value: 500 },
  { name: '11月', value: 380 },
  { name: '12月', value: 410 },
];

// Radar chart data for capabilities
export const CAPABILITY_DATA: ChartData[] = [
  { name: '组织力', value: 90, fullMark: 100 },
  { name: '影响力', value: 85, fullMark: 100 },
  { name: '活跃度', value: 95, fullMark: 100 },
  { name: '专业性', value: 80, fullMark: 100 },
  { name: '创新性', value: 75, fullMark: 100 },
];

// Placeholder images for the carousel (using Unsplash to simulate the look)
export const CAROUSEL_IMAGES = [
  "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=1000&auto=format&fit=crop", // Group photo style
  "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1000&auto=format&fit=crop", // Volunteer activity
  "https://images.unsplash.com/photo-1529390003868-6c041761274c?q=80&w=1000&auto=format&fit=crop"  // Helping others
];
