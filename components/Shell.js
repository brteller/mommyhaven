import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

// Page shell: sticky header, growing main, footer pinned to bottom.
export default function Shell({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
