import {
  BrainCircuit,
  Briefcase,
  Building2,
  Clock,
  Cloud,
  Code2,
  Compass,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  LifeBuoy,
  Lock,
  MessageSquareCode,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Workflow,
  type LucideProps,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  BrainCircuit,
  Briefcase,
  Building2,
  Clock,
  Cloud,
  Code2,
  Compass,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  LifeBuoy,
  Lock,
  MessageSquareCode,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Workflow,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = ICON_MAP[name] ?? Code2;
  return <Icon {...props} />;
}
