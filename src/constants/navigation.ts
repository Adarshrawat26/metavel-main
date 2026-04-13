import type { ComponentType } from "react";
import { 
  LayoutDashboard, 
  Newspaper, 
  TrendingUp, 
  BarChart3, 
  Map, 
  Cloud, 
  AlertTriangle, 
  Hash,
  Radio,
} from "lucide-react";
import type { Page } from "../types";

export type NavItem = {
  id: Page;
  label: string;
  icon: ComponentType<{ className?: string }>;
  group: "Main" | "Analytics";
};

export const NAV_GROUPS = ["Main", "Analytics"] as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, group: "Main" },
  { id: "realtime", label: "Real-Time Monitor", icon: Radio, group: "Main" },
  { id: "news-feed", label: "News Feed", icon: Newspaper, group: "Main" },
  { id: "keywords", label: "Keywords", icon: Hash, group: "Main" },
  { id: "sentiment-analysis", label: "Sentiment Analysis", icon: TrendingUp, group: "Analytics" },
  { id: "kpi-analytics", label: "KPI Analytics", icon: BarChart3, group: "Analytics" },
  { id: "heatmap", label: "District Heatmap", icon: Map, group: "Analytics" },
  { id: "word-cloud", label: "Word Cloud", icon: Cloud, group: "Analytics" },
  { id: "emerging-issues", label: "Emerging Issues", icon: AlertTriangle, group: "Analytics" },
];

