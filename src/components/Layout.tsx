import Header from "@components/Header";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-rows-[auto_1fr] min-h-dvh light:bg-neutral-200 dark:bg-neutral-800 dark:text-light">
      <Header />
      {children}
    </div>
  );
}
