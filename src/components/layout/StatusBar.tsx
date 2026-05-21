interface StatusBarProps {
  isOnline: boolean;
}

export default function StatusBar({ isOnline }: StatusBarProps) {
  return (
    <div className={`
      w-full px-4 py-2 flex items-center justify-center text-sm font-medium
      ${isOnline 
        ? 'bg-success-50 text-success-700 border-b border-success-200' 
        : 'bg-warning-50 text-warning-700 border-b border-warning-200'
      }
    `}>
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success-500' : 'bg-warning-500'}`}></span>
        <span>{isOnline ? '✓ Conectada' : '⚠ Sin conexión'}</span>
      </div>
    </div>
  );
}
