export type ScanClassification = {
  isBioengineered: boolean;
  beConfidence: "high" | "medium" | "unknown";
  flaggedBeIngredients: string[];
  hasFillers: boolean;
  flaggedFillers: string[];
};

const BE_TERMS = [
  "bioengineered",
  "genetically modified",
  "gmo",
  "corn syrup",
  "high fructose corn syrup",
  "soybean oil",
  "soy lecithin",
  "canola oil",
  "sugar beet",
  "cottonseed oil",
  "papaya",
  "alfalfa",
];

const FILLER_TERMS = [
  "calcium phosphate",
  "tricalcium phosphate",
  "dicalcium phosphate",
  "monocalcium phosphate",
  "silicon dioxide",
  "sodium aluminosilicate",
  "cellulose gum",
  "carboxymethylcellulose",
  "carrageenan",
  "maltodextrin",
  "modified food starch",
  "titanium dioxide",
  "tbhq",
  "bha",
  "bht",
];

export function classifyIngredients(rawText: string): ScanClassification {
  const normalized = rawText.toLowerCase();

  const flaggedBeIngredients = BE_TERMS.filter((term) =>
    normalized.includes(term)
  );
  const flaggedFillers = FILLER_TERMS.filter((term) =>
    normalized.includes(term)
  );

  const isBioengineered = flaggedBeIngredients.length > 0;
  const hasFillers = flaggedFillers.length > 0;

  let beConfidence: ScanClassification["beConfidence"] = "unknown";
  if (
    normalized.includes("bioengineered") ||
    normalized.includes("genetically modified") ||
    normalized.includes("gmo")
  ) {
    beConfidence = "high";
  } else if (isBioengineered) {
    beConfidence = "medium";
  }

  return {
    isBioengineered,
    beConfidence,
    flaggedBeIngredients,
    hasFillers,
    flaggedFillers,
  };
}
