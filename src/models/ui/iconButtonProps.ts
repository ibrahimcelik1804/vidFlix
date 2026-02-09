import { ReactNode } from 'react';

interface IconButtonProps {
  title: string;
  icon: ReactNode;
  onPress: () => () => void;
}
export type { IconButtonProps };
