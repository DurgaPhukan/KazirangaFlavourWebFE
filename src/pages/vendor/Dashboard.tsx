import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { vendorApi } from '@/api/dashboard';
import { PageTitle, Pill, Stat } from '@/components/common/Dash';
import { formatINR } from '@/lib/format';

export default function VendorDashboard() {
  const { data, isLoading } = useQuery({ queryKey: ['vendor', 'dash'], queryFn: vendorApi.dashboard });
  const s = data?.stats;
  return (
    <>
      <PageTitle title={data?.vendor?.shopName || 'Seller overview'} sub="Your shop at a glance" action={data?.vendor && <Pill>{data.vendor.isVerified ? 'verified' : data.vendor.verificationStatus}</Pill>} />
      {isLoading || !s ? <div className="h-40 animate-pulse rounded-2xl bg-muted" /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Revenue" value={formatINR(s.totalRevenue)} />
          <Stat label="Orders" value={s.totalOrders} hint={`${s.pendingOrders} pending`} />
          <Stat label="Products" value={s.totalProducts} hint={`${s.activeProducts} active`} />
          <Stat label="Out of stock" value={s.outOfStockProducts} />
        </div>)}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/vendor/add-product" className="inline-flex h-11 items-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground">Add a product</Link>
        <Link to="/vendor/orders" className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-6 font-semibold">Manage orders</Link>
      </div>
    </>
  );
}
