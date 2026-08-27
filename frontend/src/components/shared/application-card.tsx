import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

export const ApplicationCard = ({ application }: { application: any }) => (
  <Link href={`/application/${application.id}`} className="block transition-transform hover:-translate-y-1">
    <Card className="cursor-pointer hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{application.type}</CardTitle>
          <Badge variant={application.status === 'APPROVED' ? 'success' : application.status === 'REJECTED' ? 'danger' : 'warning'}>
            {application.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-500 mb-2">ID: {application.id}</p>
        <p className="text-sm">Submitted: {formatDate(application.createdAt)}</p>
        <p className="text-sm mt-1 text-navy font-medium">Current Step: {application.currentStep || 'Verification'}</p>
      </CardContent>
    </Card>
  </Link>
);
