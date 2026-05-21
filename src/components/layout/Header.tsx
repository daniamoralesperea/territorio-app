interface SectorInfo {
  name: string;
  households: number;
  visited: number;
  pending: number;
  visitPercentage: number;
}

interface HeaderProps {
  sector: SectorInfo;
}

export default function Header({ sector }: HeaderProps) {
  return (
    <header className="bg-white border-b border-neutral-200 p-4">
      {/* Sector Title */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-neutral-900">{sector.name}</h1>
        <p className="text-sm text-neutral-600 mt-1">Tu territorio asignado</p>
      </div>

      {/* Progress Overview */}
      <div className="space-y-2">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-neutral-700">
            Casas visitadas: {sector.visited} de {sector.households}
          </span>
          <span className="text-lg font-bold text-primary-600">{sector.visitPercentage}%</span>
        </div>
        
        {/* Visual Progress Bar */}
        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${sector.visitPercentage}%` }}
          ></div>
        </div>

        {/* Stats inline compactos */}
        <div className="flex items-center gap-4 mt-2 pt-2 border-t border-neutral-100">
          <span className="text-xs text-neutral-500">
            <span className="font-bold text-success-600 text-sm">{sector.visited}</span> visitadas
          </span>
          <span className="text-neutral-300">·</span>
          <span className="text-xs text-neutral-500">
            <span className="font-bold text-warning-600 text-sm">{sector.pending}</span> por visitar
          </span>
        </div>
      </div>
    </header>
  );
}
