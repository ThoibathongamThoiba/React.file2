function CounterHooks() {
  const [count, setCount] = React.useState(0);
  const [step, setStep] = React.useState(1);

  const safeStep = step === 0 ? 1 : step;

  return (
    <div>
      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      />

      <button onClick={() => setCount(count + safeStep)}>+</button>
      <button onClick={() => setCount(count - safeStep)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount(count * 2)}>Double</button>

      <p>Count: {count}</p>
    </div>
  );
}