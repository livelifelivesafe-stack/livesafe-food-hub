"use client";

import { useState } from "react";
import { classifyIngredients } from "@/lib/be-classifier";

export default function HomePage() {
  const [ingredientsText, setIngredientsText] = useState("");

  const results = classifyIngredients(ingredientsText);

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1>LiveSafe Food Hub</h1>
      <p>
        Paste an ingredient list to check for bioengineered (BE) terms and
        common filler additives.
      </p>

      <textarea
        rows={6}
        style={{ width: "100%", padding: "0.75rem", marginTop: "0.75rem" }}
        placeholder="e.g., organic oats, calcium phosphate, corn starch..."
        value={ingredientsText}
        onChange={(e) => setIngredientsText(e.target.value)}
      />

      <section style={{ marginTop: "1.5rem" }}>
        <h2>Scan Results</h2>
        <pre style={{ whiteSpace: "pre-wrap" }}>
          {JSON.stringify(results, null, 2)}
        </pre>
      </section>
    </main>
  );
}
