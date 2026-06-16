export type ProfileTemplateKey =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export type ProfileTemplate = {
  strengths: string;
  stuckPoints: string;
  expertCheck: string;
};

export type ProfileTemplateContext = {
  displayName: string;
  enneagramType: string;
  personalityType: string;
  theme: string;
};

// Claudeに依頼するときは、下の profileTemplates の空欄だけを埋めます。
// 文体は丁寧語で、断定を避け、「傾向があります」「しやすい」「することがあります」を基本にします。
// 使える差し込み語: {displayName} / {personalityType} / {enneagramType} / {theme}
export const profileTemplates: Record<ProfileTemplateKey, ProfileTemplate> = {
  INTJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  INTP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ENTJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ENTP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  INFJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  INFP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ENFJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ENFP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ISTJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ISFJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ESTJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ESFJ: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ISTP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ISFP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ESTP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
  ESFP: {
    strengths: "",
    stuckPoints: "",
    expertCheck: "",
  },
};

const fallbackTemplate: ProfileTemplate = {
  strengths:
    "{displayName}さんは、{theme}の観点から自分の傾向を整理し、次の行動につなげる材料を集めやすい状態です。{personalityType}とエニアグラム{enneagramType}の組み合わせは、次の工程でより丁寧に文章化します。",
  stuckPoints:
    "一方で、得意な見方に寄りすぎると、別の可能性を見落とすことがあります。現時点では断定せず、入力内容をもとに確認すべき論点として扱います。",
  expertCheck:
    "より詳細な見立てでは、行動の動機、ストレス時の反応、対人場面で出やすい癖をあわせて確認します。結果を固定的な判定にせず、自己理解を深める入口として使うことをおすすめします。",
};

function resolveText(text: string, fallback: string) {
  return text.trim() ? text : fallback;
}

export function getProfileTemplate(personalityType: string): ProfileTemplate {
  const key = personalityType.toUpperCase() as ProfileTemplateKey;
  const template = profileTemplates[key];

  if (!template) {
    return fallbackTemplate;
  }

  return {
    strengths: resolveText(template.strengths, fallbackTemplate.strengths),
    stuckPoints: resolveText(template.stuckPoints, fallbackTemplate.stuckPoints),
    expertCheck: resolveText(template.expertCheck, fallbackTemplate.expertCheck),
  };
}

export function renderProfileTemplate(
  text: string,
  context: ProfileTemplateContext,
) {
  return text
    .replaceAll("{displayName}", context.displayName)
    .replaceAll("{personalityType}", context.personalityType)
    .replaceAll("{enneagramType}", context.enneagramType)
    .replaceAll("{theme}", context.theme);
}
