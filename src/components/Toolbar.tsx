import { MousePointer2, Square, Circle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setTool } from '../store/annotationSlice';
import type { RootState } from '../store';
import type { Tool } from '../types/annotation';

export const Toolbar = () => {
  const activeTool = useSelector((state: RootState) => state.annotations.activeTool);
  const dispatch = useDispatch();

  const tools: { id: Tool; icon: any; label: string }[] = [
    { id: 'SELECT', icon: MousePointer2, label: 'Selection' },
    { id: 'RECTANGLE', icon: Square, label: 'Rectangle' },
    { id: 'CIRCLE', icon: Circle, label: 'Circle' },
  ];

  return (
    <aside style={{ width: '80px', borderLeft: '1px solid #ccc', padding: '10px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => dispatch(setTool(tool.id))}
          style={{
            padding: '10px',
            backgroundColor: activeTool === tool.id ? '#007bff' : '#fff',
            color: activeTool === tool.id ? '#fff' : '#000',
            border: '1px solid #ddd',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          <tool.icon size={24} />
        </button>
      ))}
    </aside>
  );
};