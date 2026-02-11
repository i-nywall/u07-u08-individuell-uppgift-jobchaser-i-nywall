import Header from "@components/Header";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-rows-[auto_1fr] h-dvh">
      <Header />
      {children}
    </div>
  );
}
