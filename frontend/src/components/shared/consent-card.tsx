import { HTMLAttributes, forwardRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { formatDate } from '@/lib/utils';

export const ConsentCard = forwardRef<HTMLDivElement, any>(
  ({ consent, onGrant, onRevoke, ...props }, ref) => {
    return (
      <Card ref={ref} {...props}>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg">{consent.department}</CardTitle>
            <Badge variant={consent.status === 'ACTIVE' ? 'success' : consent.status === 'REVOKED' ? 'danger' : 'warning'}>
              {consent.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm font-medium mb-1">Data: <span className="font-normal text-gray-600">{consent.dataType}</span></p>
          <p className="text-sm font-medium mb-4">Expires: <span className="font-normal text-gray-600">{formatDate(consent.expiresAt)}</span></p>
          
          <div className="flex gap-2">
            {consent.status !== 'ACTIVE' && <Button size="sm" onClick={() => onGrant(consent.id)}>Grant</Button>}
            {consent.status === 'ACTIVE' && <Button size="sm" variant="danger" onClick={() => onRevoke(consent.id)}>Revoke</Button>}
          </div>
        </CardContent>
      </Card>
    );
  }
);
ConsentCard.displayName = "ConsentCard";
