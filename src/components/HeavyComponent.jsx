function HeavyComponent() {
  const start = performance.now();

  let total = 0;

  for (let i = 0; i < 1500000000; i++) {
    total += i;
  }

  const end = performance.now();

  console.log(
    `HeavyComponent carregado em ${((end - start) / 1000).toFixed(2)} segundos`,
  );

  return (
    <div className="card">
      <h2>Componente Pesado</h2>
      <p>Total calculado: {total}</p>
    </div>
  );
}

export default HeavyComponent;
