import React from 'react';

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="overflow-hidden border border-border bg-card rounded-lg animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-6 bg-muted rounded w-1/3" />
        <div className="h-3 bg-muted rounded w-1/2" />
      </div>
    </div>
  );
};

export const CategoryCardSkeleton: React.FC = () => {
  return (
    <div className="overflow-hidden border border-border bg-card rounded-lg animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-3 flex items-center justify-center">
        <div className="h-4 bg-muted rounded w-24" />
      </div>
    </div>
  );
};

export const PageHeaderSkeleton: React.FC = () => {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-8 bg-muted rounded w-64" />
      <div className="h-4 bg-muted rounded w-96" />
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="space-y-3 animate-pulse">
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="h-16 bg-muted rounded" />
      ))}
    </div>
  );
};
