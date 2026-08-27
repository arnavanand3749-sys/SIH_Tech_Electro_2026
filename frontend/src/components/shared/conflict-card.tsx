import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';

export const ConflictCard = ({ conflict, onResolve }: { conflict: any, onResolve: (id: string, value: string) => void }) => (
  <Card className="border-l-4 border-l-yellow-500">
    <CardHeader className="pb-2">
      <CardTitle className="text-lg">Conflict: {conflict.field}</CardTitle>
      <p className="text-sm text-gray-500">App ID: {conflict.applicationId}</p>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 bg-gray-50 rounded border">
          <p className="text-xs text-gray-500 uppercase font-semibold">{conflict.sourceA}</p>
          <p className="font-medium mt-1">{conflict.valueA}</p>
          <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => onResolve(conflict.id, conflict.valueA)}>Accept This</Button>
        </div>
        <div className="p-3 bg-gray-50 rounded border">
          <p className="text-xs text-gray-500 uppercase font-semibold">{conflict.sourceB}</p>
          <p className="font-medium mt-1">{conflict.valueB}</p>
          <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => onResolve(conflict.id, conflict.valueB)}>Accept This</Button>
        </div>
      </div>
    </CardContent>
  </Card>
);
