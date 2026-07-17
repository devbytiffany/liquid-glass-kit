import Button from './components/Button';

export default function App() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>Liquid Glass Kit — component preview</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px', maxWidth: '300px' }}>
        <Button>Secondary</Button>
        <Button>Secondary</Button>
      </div>
    </div>
  );
}