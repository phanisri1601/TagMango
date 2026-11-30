import { Award, Book, Briefcase, Calendar, Chart, Code, Compass, Grid, Layers, Megaphone, Message, Pen, Phone, Target, TrendUp, User, Video } from "./primitives";

const MAP = { code: Code, briefcase: Briefcase, pen: Pen, megaphone: Megaphone, compass: Compass, trend: TrendUp, user: User, layers: Layers, target: Target, calendar: Calendar, chart: Chart, grid: Grid, video: Video, message: Message, award: Award, book: Book, phone: Phone };

export type IconName = keyof typeof MAP;

export default function Icon({ name, className }: { name: string; className?: string }) {
  const C = MAP[name as IconName] || Grid;
  return <C className={className} />;
}
