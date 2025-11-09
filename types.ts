
export interface Tool {
  id: string;
  title: string;
  description: string;
  category: string;
  component: React.FC;
}

export interface ToolCategory {
  title: string;
  tools: Tool[];
}
