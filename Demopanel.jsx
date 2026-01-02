export default function DemoPanel({ selectedHook }) {
  const DemoComponent = selectedHook.component;

  return (
    <main className="demo-panel">
      <h2>{selectedHook.name}</h2>
      <p className="description">{selectedHook.description}</p>
      <div className="demo-container">
        <DemoComponent />
      </div>
    </main>
  );
}export default function DemoPanel({ selectedHook }) {
  const DemoComponent = selectedHook.component;

  return (
    <main className="demo-panel">
      <h2>{selectedHook.name}</h2>
      <p className="description">{selectedHook.description}</p>
      <div className="demo-container">
        <DemoComponent />
      </div>
    </main>
  );
}