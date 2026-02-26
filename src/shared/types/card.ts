export interface ProcessingCardProps {
  unfulfilledCount: number;
  percentOnTime: number;
  returnsToProcess: number;
}

export interface SummaryCardProps {
  title: string;
  orders: number;
  ordersLabel?: string;
  secondaryValue?: string;
  secondaryLabel?: string;
  comparison?: {
    diff: number;
    label: string;
    trend: "up" | "down" | "same";
  };
}
