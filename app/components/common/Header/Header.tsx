import { LinkLayout } from '..';

function Header() {
  return (
    <div className="flex justify-between items-center bg-emerald-400 text-white p-4">
      <LinkLayout to="/" prefetch="intent">
        <h1 className="text-3xl tracking-tighter">yamakenji blog</h1>
      </LinkLayout>
    </div>
  );
}

export { Header };
