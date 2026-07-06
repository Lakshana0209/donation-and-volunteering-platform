import { useState } from 'react';

export function useSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const toggle = () => setCollapsed(p => !p);
  return { collapsed, toggle };
}
