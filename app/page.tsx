export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">SubsiGuard</h1>
      <p className="text-xl text-muted-foreground">Subsidy Leakage & Fraud Detection Dashboard</p>
      <div className="mt-8 flex gap-4">
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90">
          Dashboard
        </button>
        <button className="px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded">
          Documentation
        </button>
      </div>
    </div>
  );
}
