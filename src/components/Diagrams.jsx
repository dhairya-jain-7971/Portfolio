// Architecture sketches drawn from each project's README/resume facts. Not screenshots.
const Node = ({ x, y, w = 150, h = 50, lines, tone = 'cream' }) => (
  <g className={`node ${tone}`}>
    <rect x={x} y={y} width={w} height={h} rx="3" />
    {lines.map((t, i) => (
      <text key={t} x={x + w / 2} y={y + h / 2 + (i - (lines.length - 1) / 2) * 17 + 5} textAnchor="middle">{t}</text>
    ))}
  </g>
);
const Arrow = ({ d, dashed }) => <path className={`arrow${dashed ? ' dashed' : ''}`} d={d} markerEnd="url(#head)" />;
const Defs = () => (
  <defs>
    <marker id="head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
    </marker>
  </defs>
);

export function AshaDiagram() {
  return (
    <svg viewBox="0 0 640 430" role="img" aria-label="Asha Awaaz architecture: spoken visit notes are transcribed on the device, queued in IndexedDB while offline, then synced to a Node and MongoDB backend that feeds the nurse dashboard.">
      <Defs />
      <rect className="zone" x="14" y="14" width="612" height="190" rx="4" />
      <text className="zone-label" x="30" y="40">ON THE DEVICE · WORKS WITH NO NETWORK</text>
      <Node x={34} y={70} w={150} h={64} lines={['Health worker speaks', 'Hindi · Marathi · English']} />
      <Node x={244} y={70} w={150} h={64} lines={['Speech-to-text', 'Gnani / browser']} />
      <Node x={454} y={70} w={150} h={64} lines={['IndexedDB', 'write queue']} tone="coral" />
      <Arrow d="M184 102 H240" /><Arrow d="M394 102 H450" />
      <text className="note" x="529" y="170" textAnchor="middle">visits are saved even offline</text>

      <Arrow d="M529 206 V252" dashed />
      <text className="note accent" x="545" y="236">back online</text>

      <rect className="zone solid" x="14" y="258" width="612" height="158" rx="4" />
      <text className="zone-label" x="30" y="284">SERVER</text>
      <Node x={454} y={306} w={150} h={64} lines={['Sync', 'last-write-wins']} tone="coral" />
      <Node x={244} y={306} w={150} h={64} lines={['Node API', 'scrypt PINs']} />
      <Node x={34} y={306} w={150} h={64} lines={['MongoDB', 'nurse dashboard']} />
      <Arrow d="M454 338 H398" /><Arrow d="M244 338 H188" />
    </svg>
  );
}

export function PayDiagram() {
  return (
    <svg viewBox="0 0 640 430" role="img" aria-label="Pay-pipeline architecture: an untrusted LLM orchestrator can only act through a rule-based policy engine, which gates payments on Razorpay test mode; signed webhooks are reconciled and every action is written to a hash-chained audit trail.">
      <Defs />
      <rect className="zone" x="14" y="14" width="190" height="270" rx="4" />
      <text className="zone-label" x="30" y="40">UNTRUSTED</text>
      <Node x={34} y={70} w={150} h={64} lines={['LLM orchestrator', 'multi-agent buyer']} />
      <Node x={34} y={170} w={150} h={64} lines={['LlamaIndex agents', 'propose actions']} />
      <Arrow d="M109 134 V166" />

      <line className="boundary" x1="222" y1="14" x2="222" y2="284" />
      <text className="note accent" x="222" y="304" textAnchor="middle">trust boundary</text>

      <rect className="zone solid" x="240" y="14" width="386" height="270" rx="4" />
      <text className="zone-label" x="256" y="40">TRUSTED · FASTAPI + SQLITE</text>
      <Node x={256} y={70} w={170} h={86} lines={['Policy engine', 'spend limits', 'idempotency', 'human approval']} tone="coral" />
      <Node x={456} y={70} w={150} h={64} lines={['Razorpay', 'test mode']} />
      <Node x={456} y={190} w={150} h={64} lines={['Signed webhooks', '+ reconciliation']} />
      <Arrow d="M184 202 H214 V112 H252" />
      <Arrow d="M426 102 H452" />
      <Arrow d="M531 134 V186" dashed />

      <text className="zone-label" x="30" y="338">HMAC-SIGNED · HASH-CHAINED AUDIT TRAIL</text>
      {[0, 1, 2, 3].map(i => (
        <g key={i} className="node cream">
          <rect x={34 + i * 148} y="352" width="122" height="46" rx="3" />
          <text x={34 + i * 148 + 61} y="372" textAnchor="middle">block {i + 1}</text>
          <text className="note" x={34 + i * 148 + 61} y="388" textAnchor="middle">prev hash + HMAC</text>
          {i < 3 && <Arrow d={`M${34 + i * 148 + 122} 375 H${34 + (i + 1) * 148 - 2}`} />}
        </g>
      ))}
      <Arrow d="M531 254 V330 H586 V374" dashed />
    </svg>
  );
}
