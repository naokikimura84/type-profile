export type FunctionStackItem = {
  label: string;
  value: string;
};

export type SocionicsProfile = {
  alias: string;
  code: string;
  label: string;
  stack: FunctionStackItem[];
};

const mbtiStackLabels = [
  "① 主機能",
  "② 補助機能",
  "③ 第三機能",
  "④ 劣等機能",
  "⑤ 対立機能",
  "⑥ 毒親機能",
  "⑦ 盲点機能",
  "⑧ 悪魔機能",
];

const mbtiStacks: Record<string, string[]> = {
  INTJ: ["Ni", "Te", "Fi", "Se"],
  INTP: ["Ti", "Ne", "Si", "Fe"],
  ENTJ: ["Te", "Ni", "Se", "Fi"],
  ENTP: ["Ne", "Ti", "Fe", "Si"],
  INFJ: ["Ni", "Fe", "Ti", "Se"],
  INFP: ["Fi", "Ne", "Si", "Te"],
  ENFJ: ["Fe", "Ni", "Se", "Ti"],
  ENFP: ["Ne", "Fi", "Te", "Si"],
  ISTJ: ["Si", "Te", "Fi", "Ne"],
  ISFJ: ["Si", "Fe", "Ti", "Ne"],
  ESTJ: ["Te", "Si", "Ne", "Fi"],
  ESFJ: ["Fe", "Si", "Ne", "Ti"],
  ISTP: ["Ti", "Se", "Ni", "Fe"],
  ISFP: ["Fi", "Se", "Ni", "Te"],
  ESTP: ["Se", "Ti", "Fe", "Ni"],
  ESFP: ["Se", "Fi", "Te", "Ni"],
};

const oppositeAttitudes: Record<string, string> = {
  Ne: "Ni",
  Ni: "Ne",
  Se: "Si",
  Si: "Se",
  Te: "Ti",
  Ti: "Te",
  Fe: "Fi",
  Fi: "Fe",
};

const socionicsStackLabels = [
  "① 基底",
  "② 創造",
  "③ 役割",
  "④ 脆弱",
  "⑤ 暗示",
  "⑥ 動員",
  "⑦ 無視",
  "⑧ 証明",
];

const socionicsProfiles: SocionicsProfile[] = [
  { code: "ILE", alias: "ENTp", label: "ILE (ENTp)", stack: stack(["Ne", "Ti", "Se", "Fi", "Si", "Fe", "Ni", "Te"]) },
  { code: "SEI", alias: "ISFp", label: "SEI (ISFp)", stack: stack(["Si", "Fe", "Ni", "Te", "Ne", "Ti", "Se", "Fi"]) },
  { code: "ESE", alias: "ESFj", label: "ESE (ESFj)", stack: stack(["Fe", "Si", "Te", "Ni", "Ti", "Ne", "Fi", "Se"]) },
  { code: "LII", alias: "INTj", label: "LII (INTj)", stack: stack(["Ti", "Ne", "Fi", "Se", "Fe", "Si", "Te", "Ni"]) },
  { code: "EIE", alias: "ENFj", label: "EIE (ENFj)", stack: stack(["Fe", "Ni", "Te", "Si", "Ti", "Se", "Fi", "Ne"]) },
  { code: "LSI", alias: "ISTj", label: "LSI (ISTj)", stack: stack(["Ti", "Se", "Fi", "Ne", "Fe", "Ni", "Te", "Si"]) },
  { code: "SLE", alias: "ESTp", label: "SLE (ESTp)", stack: stack(["Se", "Ti", "Ne", "Fi", "Ni", "Fe", "Si", "Te"]) },
  { code: "IEI", alias: "INFp", label: "IEI (INFp)", stack: stack(["Ni", "Fe", "Si", "Te", "Se", "Ti", "Ne", "Fi"]) },
  { code: "SEE", alias: "ESFp", label: "SEE (ESFp)", stack: stack(["Se", "Fi", "Ne", "Ti", "Ni", "Te", "Si", "Fe"]) },
  { code: "ILI", alias: "INTp", label: "ILI (INTp)", stack: stack(["Ni", "Te", "Si", "Fe", "Se", "Fi", "Ne", "Ti"]) },
  { code: "LIE", alias: "ENTj", label: "LIE (ENTj)", stack: stack(["Te", "Ni", "Fe", "Si", "Fi", "Se", "Ti", "Ne"]) },
  { code: "ESI", alias: "ISFj", label: "ESI (ISFj)", stack: stack(["Fi", "Se", "Ti", "Ne", "Te", "Ni", "Fe", "Si"]) },
  { code: "LSE", alias: "ESTj", label: "LSE (ESTj)", stack: stack(["Te", "Si", "Fe", "Ni", "Fi", "Ne", "Ti", "Se"]) },
  { code: "EII", alias: "INFj", label: "EII (INFj)", stack: stack(["Fi", "Ne", "Ti", "Se", "Te", "Si", "Fe", "Ni"]) },
  { code: "IEE", alias: "ENFp", label: "IEE (ENFp)", stack: stack(["Ne", "Fi", "Se", "Ti", "Si", "Te", "Ni", "Fe"]) },
  { code: "SLI", alias: "ISTp", label: "SLI (ISTp)", stack: stack(["Si", "Te", "Ni", "Fe", "Ne", "Fi", "Se", "Ti"]) },
];

const socionicsLookup = new Map(
  socionicsProfiles.flatMap((profile) => [
    [profile.code.toUpperCase(), profile],
    [profile.alias.toUpperCase(), profile],
    [profile.label.toUpperCase(), profile],
    [`${profile.code}(${profile.alias})`.toUpperCase(), profile],
  ]),
);

const psychosophyLabels: Record<string, string> = {
  V: "意志",
  L: "論理",
  E: "感情",
  F: "物質",
};

function stack(values: string[]) {
  return values.map((value, index) => ({
    label: socionicsStackLabels[index],
    value,
  }));
}

export function getMbtiStack(type: string) {
  const normalized = type.toUpperCase();
  const values = mbtiStacks[normalized] ?? [];
  const fullStack = [
    ...values,
    ...values.map((value) => oppositeAttitudes[value] ?? value),
  ];

  return fullStack.map((value, index) => ({
    label: mbtiStackLabels[index],
    value,
  }));
}

export function getSocionicsProfile(input: string) {
  const normalized = input.replace(/\s/g, "").toUpperCase();
  return socionicsLookup.get(normalized);
}

export function formatPsychosophy(input: string) {
  const normalized = input.trim().toUpperCase();

  if (!/^[VLEF]{4}$/.test(normalized)) {
    return {
      label: input,
      positions: [] as FunctionStackItem[],
    };
  }

  return {
    label: normalized,
    positions: normalized.split("").map((letter, index) => ({
      label: `${index + 1}${letter}`,
      value: psychosophyLabels[letter] ?? letter,
    })),
  };
}
