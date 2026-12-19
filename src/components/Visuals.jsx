// Designed visuals for the two projects. They illustrate how each system works using facts
// from the project READMEs and the app's default policy values; they are not screenshots.

export function AshaVisual() {
  const bars = Array.from({ length: 36 }, (_, i) => i);
  return (
    <div className="viz viz-asha" role="img" aria-label="Illustration: a health worker speaks a visit in Hindi, and Asha Awaaz turns it into structured fields that are read back before saving.">
      <p className="viz-tag" lang="hi">बोलो, लिख जाएगा।</p>
      <p className="viz-tag-en">Speak, and it gets written.</p>
      <div className="wave" aria-hidden="true">
        {bars.map(i => <i key={i} style={{ '--i': i, '--h': `${18 + Math.abs(Math.sin(i * 0.55) * 62) + Math.abs(Math.cos(i * 0.23)) * 20}%` }} />)}
      </div>
      <p className="utter" lang="hi">“सुनीता देवी, सातवां महीना, BP 140/90, पैर में सूजन है”</p>
      <div className="arrow-down" aria-hidden="true" />
      <ul className="fields">
        <li style={{ '--k': 0 }}><span>Name</span>Sunita Devi</li>
        <li style={{ '--k': 1 }}><span>Month</span>7th</li>
        <li style={{ '--k': 2 }} className="warn"><span>BP</span>140/90</li>
        <li style={{ '--k': 3 }}><span>Symptom</span>Swelling in feet</li>
      </ul>
      <p className="confirm">Saved only after “haan”</p>
    </div>
  );
}

export function PayVisual() {
  return (
    <div className="viz viz-pay" role="img" aria-label="Illustration: an untrusted AI buyer agent can only reach Razorpay through a deterministic policy engine with spend limits, an approval threshold and idempotency checks; every step is written to a hash-chained audit log.">
      <div className="diode">
        <div className="node node-agent" style={{ '--s': 0 }}><span className="node-k">Untrusted</span><strong>AI agent</strong></div>
        <div className="wire" aria-hidden="true"><i style={{ '--s': 1 }} /></div>
        <div className="node node-policy" style={{ '--s': 2 }}><span className="node-k">Deterministic</span><strong>Policy</strong></div>
        <div className="wire" aria-hidden="true"><i style={{ '--s': 3 }} /></div>
        <div className="node node-rail" style={{ '--s': 4 }}><span className="node-k">Test mode</span><strong>Razorpay</strong></div>
      </div>
      <ul className="rules">
        <li><b>≤ ₹5,000</b>per transaction</li>
        <li><b>&gt; ₹3,000</b>needs a human</li>
        <li><b>₹15,000</b>session cap</li>
        <li><b>1×</b>per idempotency key</li>
      </ul>
      <div className="trail">
        <div className="chain" aria-hidden="true">
          {['order', 'policy', 'pending', 'webhook', 'captured'].map((t, i) => (
            <div className="block" key={t} style={{ '--s': i + 5 }}><span className="hash">#{i + 1}</span><span>{t}</span></div>
          ))}
        </div>
        <p className="chain-note">Hash-chained, HMAC-signed audit trail</p>
      </div>
    </div>
  );
}
