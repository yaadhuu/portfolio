import {
  siPython, siLangchain, siHuggingface, siPytorch, siTensorflow, siScikitlearn, siPandas, siNumpy,
  siFastapi, siFlask, siPostgresql, siSqlite, siMqtt, siDocker, siGithubactions, siNextdotjs,
  siTypescript, siReact, siThreedotjs, siStreamlit, siTailwindcss, siNvidia, siCoursera, siMeta,
} from "simple-icons";

// Tool and issuer marks from Simple Icons (CC0). Names without an icon render as text only.
const ICONS: Record<string, { path: string; hex: string }> = {
  Python: siPython, LangChain: siLangchain, "Hugging Face": siHuggingface, PyTorch: siPytorch, TensorFlow: siTensorflow,
  "scikit-learn": siScikitlearn, Pandas: siPandas, NumPy: siNumpy, FastAPI: siFastapi, Flask: siFlask,
  PostgreSQL: siPostgresql, SQLite: siSqlite, MQTT: siMqtt, Docker: siDocker, "GitHub Actions": siGithubactions,
  "Next.js": siNextdotjs, TypeScript: siTypescript, React: siReact, "three.js": siThreedotjs, Streamlit: siStreamlit,
  Tailwind: siTailwindcss, nvidia: siNvidia, coursera: siCoursera, "Llama 3.3": siMeta,
};

export function hasIcon(name: string) { return name in ICONS; }

export default function ToolIcon({ name, size = 14, brand = false }: { name: string; size?: number; brand?: boolean }) {
  const i = ICONS[name];
  if (!i) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={brand ? `#${i.hex}` : "currentColor"} className="shrink-0">
      <path d={i.path} />
    </svg>
  );
}
