import { Card, CardContent } from '../ui/card';

export const DepartmentHealth = ({ department }: { department: any }) => (
  <Card>
    <CardContent className="p-4 flex justify-between items-center">
      <div>
        <p className="font-semibold text-lg">{department.name}</p>
        <p className="text-sm text-gray-500">Latency: {department.latency}ms | Success: {department.successRate}%</p>
      </div>
      <div className="flex items-center gap-2">
        <span className={`h-3 w-3 rounded-full ${department.status === 'HEALTHY' ? 'bg-green-500' : department.status === 'DEGRADED' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
        <span className="text-sm font-medium">{department.status}</span>
      </div>
    </CardContent>
  </Card>
);
