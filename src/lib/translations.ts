export const translations = {
  en: {
    nav: {
      home: "Home",
      vision: "Vision",
      technology: "Science",
      pipeline: "Pipeline",
      leadership: "Team",
      contact: "Contact",
      tagline: "Innovation Beyond Life Sciences"
    },
    hero: {
      badge: "Akkermansia muciniphila · Precision Neurobiome",
      lines: [
        [{ text: "Akkermansia", hl: true }, { text: ",", hl: false }],
        [{ text: "Beyond Probiotics,", hl: false }],
        [{ text: "Toward ", hl: false }, { text: "Therapeutics", hl: true }]
      ],
      description: "EuVio studies how Akkermansia muciniphila acts on neurons through the gut-brain axis, and engineers it with genome editing."
    },
    vision: {
      title: "Vision",
      subtitle: "Beyond the Gut, Into the Mind!",
      missionStatement: "Building on Akkermansia muciniphila research, EuVio's innovative biotechnology goes beyond probiotics toward therapeutics that protect the brain. Two brands carry this forward: EuVio Biotech for therapeutics, and EuVio HealthCare for everyday nutrition."
    },
    problemSolution: {
      painPoint: {
        title: "A Growing Mental Health Burden, and the Need for New Mechanisms",
        description: "About 4% of the world's population lives with depression, and more than 1.1 million people a year receive treatment for depression in Korea. Chronic stress is known to alter the structure of neurons, which calls for approaches built on new mechanisms.",
        metrics: [
          {
            value: 4,
            decimals: 0,
            suffix: "%",
            label: "Share of the global population with depression (about 322 million people)",
            detail: "WHO, 2023 estimate"
          },
          {
            value: 1.1,
            decimals: 1,
            suffix: "M+",
            label: "Patients treated for depression in Korea (1,109,300)",
            detail: "HIRA Korea, 2024"
          }
        ],
        noteTitle: "Why the gut-brain axis",
        noteBody: "The gut and the brain exchange signals constantly. EuVio studies how Akkermansia muciniphila, a bacterium of the human gut, acts on neurons through this axis, and develops that science into nutrition and therapeutics."
      }
    },
    akkermansia: {
      eyebrow: "About Akkermansia",
      title: "What is Akkermansia muciniphila?",
      facts: [
        {
          title: "A resident of the human gut",
          body: "Akkermansia muciniphila is a bacterium that lives in the mucus layer of the human intestine. It was first isolated and named in 2004.",
          source: "Derrien et al., Int J Syst Evol Microbiol 2004",
          href: "https://doi.org/10.1099/ijs.0.02873-0"
        },
        {
          title: "A next-generation microbe",
          body: "Unlike conventional lactic acid bacteria, it is strictly anaerobic and hard to culture, which is why it is described as a next-generation probiotic candidate.",
          source: "",
          href: ""
        },
        {
          title: "Safety assessed in Europe",
          body: "In 2021 the European Food Safety Authority (EFSA) concluded that pasteurised Akkermansia muciniphila is safe as a novel food under the specified conditions of use.",
          source: "EFSA Journal 2021;19(9):6780",
          href: "https://doi.org/10.2903/j.efsa.2021.6780"
        }
      ],
      closing: "Not all Akkermansia are alike. Effects depend on the strain, the form and the evidence. EuVio isolates its own strains and selects development strains through genome-based safety assessment."
    },
    technology: {
      title: "Science & Technology",
      subtitle: "Akkermansia and the Gut-Brain Axis",
      diagramGut: "Akkermansia signals that begin in the gut travel along the gut-brain axis.",
      diagramBrain: "Research on the structure and function of brain neurons.",
      item1_title: "Neuronal Structure",
      item1_desc: "[Consistent results in two strains] In two Akkermansia strains of different origin, we observed recovery of the dendritic structure of brain neurons, beyond behavioral change (mouse models).",
      item2_title: "Live and Pasteurized",
      item2_desc: "[Pasteurized Akkermansia] Effects were observed not only with live but also with pasteurized Akkermansia (mouse model), a form generally regarded as easier to store and distribute than live cells. This is a basis for development from food to therapeutics.",
      item3_title: "Papers and Patents",
      item3_desc: "[Published evidence] Published in Gut Microbes (2025), with a second paper in press at Journal of Microbiology (2026). EuVio holds registered patent KR 10-2835266 and has filed for its Akkermansia genome-editing platform.",
      pubsTitle: "Publications on Akkermansia by EuVio's founding scientists",
      pubsNote: "All results are from mouse models.",
      doiLabel: "Read paper",
      publications: [
        {
          journal: "Journal of Microbiology",
          year: "2026",
          status: "In press (December 2026)",
          title: "Live and Pasteurized Akkermansia muciniphila H29 Attenuate Chronic Stress–Induced Behavioral and Neuronal Alterations with ER Proteostasis–Related Transcriptional Changes",
          doi: ""
        },
        {
          journal: "Gut Microbes",
          year: "2025",
          status: "",
          title: "Akkermansia muciniphila reverses neuronal atrophy in Negr1 knockout mice with depression-like phenotypes",
          doi: "10.1080/19490976.2025.2508424"
        }
      ],
      patent: "Registered patent held by EuVio: KR 10-2835266, Akkermansia muciniphila m3-2 strain and its use (2025)"
    },
    pipeline: {
      eyebrow: "Pipeline",
      title: "Akkermansia: Beyond Probiotics, Toward Therapeutics",
      description: "Nutrition and therapeutics are developed on separate tracks, each with its own evidence and regulatory path.",
      labels: { target: "Target", path: "Path", stage: "Stage" },
      tracks: [
        {
          brand: "EuVio HealthCare",
          logo: "/images/euvio-logo-healthcare.svg?v=12",
          name: "Akkermansia functional ingredient",
          target: "Mind and brain wellness ingredients",
          path: "Temporary food ingredient approval → Functional ingredient approval (MFDS, Korea)",
          stage: "Development strain selection and evaluation"
        },
        {
          brand: "EuVio Biotech",
          logo: "/images/euvio-logo-biotech.png",
          name: "Engineered Akkermansia therapeutics",
          target: "Neurological disorders",
          path: "Akkermansia candidates designed with genome editing",
          stage: "Discovery / Preclinical research"
        }
      ],
      note: "Therapeutic programs are at the research stage and are not approved medicines."
    },
    brand: {
      title: "Akkermansia Science for Everyday Life",
      subtitle: "MindBiotics™",
      description: "MindBiotics™ is the consumer brand of EuVio HealthCare, built on EuVio's Akkermansia research. It is being prepared for launch.",
      chips: ["Built on Akkermansia research", "Coming soon"]
    },
    leadership: {
      title: "Where Academic Rigor Meets Agile Execution",
      description: "EuVio is led by a founding team of six professors, deliberately assembled to span the full innovation spectrum-from microbiome science and molecular biology to bioengineering and translational research. This cross-disciplinary leadership structure enables us to approach complex biological problems from multiple scientific angles, accelerating both discovery and real-world application.\n\nBuilt on a \"Lean & Deep\" philosophy, we combine academic rigor with startup agility-streamlining execution (Lean) while advancing deep scientific insight (Deep). This allows us to efficiently translate breakthrough science into commercially viable, high-impact solutions."
    },
    contact: {
      title: "Contact Us",
      desc_line1: "Join us in pioneering biotech innovations.",
      desc_line2: "Leave your inquiries and partnership interests, and we will respond promptly.",
      headquarters: "Room 609, Biological Sciences Bldg. (N11), Chungnam National University, 99 Daehak-ro, Yuseong-gu, Daejeon 34134, Republic of Korea",
      email: "euvio@euvio.co.kr",
      emailLabel: "Email",
      addressLabel: "Headquarters",
      form: {
        title: "Partnership & Research Inquiries",
        name: "Name",
        email: "Email",
        org: "Organization (optional)",
        message: "Message",
        consent: "I agree to the collection and use of my name, email and organization to respond to this inquiry. They are kept for 1 year and then deleted.",
        submit: "Send",
        sending: "Sending…",
        success: "Thank you. We will get back to you soon.",
        error: "Sending failed. Please email us directly at"
      }
    },
    footer: {
      rights: "EuVio Inc. (유비오 주식회사) All rights reserved."
    }
  },
  ko: {
    nav: {
      home: "HOME",
      vision: "VISION",
      technology: "SCIENCE",
      pipeline: "PIPELINE",
      leadership: "TEAM",
      contact: "CONTACT",
      tagline: "Innovation Beyond Life Sciences"
    },
    hero: {
      badge: "Akkermansia muciniphila · Precision Neurobiome",
      lines: [
        [{ text: "아커만시아", hl: true }, { text: ",", hl: false }],
        [{ text: "프로바이오틱스를 넘어", hl: false }],
        [{ text: "의약품", hl: true }, { text: " 개발까지", hl: false }]
      ],
      description: "유비오(EuVio)는 아커만시아 뮤시니필라가 장-뇌 축을 통해 신경세포에 작용하는 기전을 연구하고, 유전자 편집 기술로 정밀하게 설계합니다."
    },
    vision: {
      title: "Vision",
      subtitle: "장에서 뇌까지, 삶의 질을 바꾸는 혁신!",
      missionStatement: "아커만시아 뮤시니필라 연구에서 출발한 유비오의 바이오테크놀로지는 프로바이오틱스를 넘어, 뇌신경 건강을 지키는 의약품 개발까지 나아갑니다. 의약품은 EuVio Biotech, 일상의 건강은 EuVio HealthCare가 이어갑니다."
    },
    problemSolution: {
      painPoint: {
        title: "커지는 정신건강 부담, 새로운 기전이 필요합니다",
        description: "전 세계 인구의 약 4%가 우울증을 겪고 있으며, 국내에서도 한 해 110만 명 이상이 우울증으로 진료를 받습니다. 만성 스트레스는 신경세포의 구조를 변화시키는 것으로 알려져 있어, 새로운 기전에 기반한 접근이 필요합니다.",
        metrics: [
          {
            value: 4,
            decimals: 0,
            suffix: "%",
            label: "전 세계 인구 중 우울증을 겪는 비율 (약 3억 2,200만 명)",
            detail: "WHO, 2023년 추정"
          },
          {
            value: 110,
            decimals: 0,
            suffix: "만+",
            label: "국내 우울증 진료 인원 (110만 9,300명)",
            detail: "건강보험심사평가원, 2024년"
          }
        ],
        noteTitle: "왜 장-뇌 축인가",
        noteBody: "장과 뇌는 끊임없이 신호를 주고받습니다. 유비오는 사람의 장에 사는 아커만시아 뮤시니필라가 이 축을 통해 신경세포에 작용하는 기전을 연구하고, 그 과학을 식품과 의약품으로 발전시킵니다."
      }
    },
    akkermansia: {
      eyebrow: "About Akkermansia",
      title: "아커만시아 뮤시니필라란?",
      facts: [
        {
          title: "사람의 장에 사는 미생물",
          body: "아커만시아 뮤시니필라(Akkermansia muciniphila)는 사람 장의 점액층에 사는 세균으로, 2004년에 처음 분리되어 이름이 붙었습니다.",
          source: "Derrien 외, Int J Syst Evol Microbiol 2004",
          href: "https://doi.org/10.1099/ijs.0.02873-0"
        },
        {
          title: "차세대 미생물",
          body: "기존 유산균과 달리 산소가 없는 환경에서만 자라 배양이 까다롭습니다. 그래서 차세대 프로바이오틱스 후보로 불립니다.",
          source: "",
          href: ""
        },
        {
          title: "유럽에서 안전성 평가",
          body: "2021년 유럽식품안전청(EFSA)은 저온 살균한 아커만시아 뮤시니필라가 정해진 사용 조건에서 신규 식품(novel food)으로 안전하다고 결론 내렸습니다.",
          source: "EFSA Journal 2021;19(9):6780",
          href: "https://doi.org/10.2903/j.efsa.2021.6780"
        }
      ],
      closing: "모든 아커만시아가 같지는 않습니다. 효과는 균주와 형태, 그리고 근거에 따라 다릅니다. 유비오는 아커만시아 균주를 직접 분리하고, 유전체 기반 안전성 평가를 거쳐 개발 균주를 선별합니다."
    },
    technology: {
      title: "Science & Technology",
      subtitle: "아커만시아와 장-뇌 축",
      diagramGut: "장에서 시작된 아커만시아의 신호가 장-뇌 축을 따라 전달",
      diagramBrain: "뇌 신경세포의 구조와 기능에 대한 연구",
      item1_title: "신경세포 구조 회복",
      item1_desc: "[두 균주에서 확인한 일관된 결과] 기원이 다른 두 아커만시아 균주에서, 행동 변화를 넘어 뇌 신경세포의 수상돌기 구조가 회복되는 것을 확인했습니다 (마우스 모델).",
      item2_title: "생균과 사균",
      item2_desc: "[저온 살균 아커만시아] 생균뿐 아니라 저온 살균(Pasteurization)한 아커만시아에서도 효과를 확인했습니다 (마우스 모델). 사균은 일반적으로 생균보다 보관과 유통에 유리한 형태로 알려져 있어, 식품부터 의약품까지 개발을 넓히는 토대가 됩니다.",
      item3_title: "논문과 특허",
      item3_desc: "[공개된 근거] 국제 학술지 Gut Microbes(2025)에 게재했고, Journal of Microbiology(2026)에 게재 예정입니다. 등록 특허 제10-2835266호를 보유하고 있으며, 아커만시아 유전자 편집 플랫폼 특허를 출원했습니다.",
      pubsTitle: "유비오 공동창업 연구진의 아커만시아 논문",
      pubsNote: "모든 결과는 마우스 모델 연구입니다.",
      doiLabel: "논문 보기",
      publications: [
        {
          journal: "Journal of Microbiology",
          year: "2026",
          status: "게재 예정 (2026년 12월)",
          title: "Live and Pasteurized Akkermansia muciniphila H29 Attenuate Chronic Stress–Induced Behavioral and Neuronal Alterations with ER Proteostasis–Related Transcriptional Changes",
          doi: ""
        },
        {
          journal: "Gut Microbes",
          year: "2025",
          status: "",
          title: "Akkermansia muciniphila reverses neuronal atrophy in Negr1 knockout mice with depression-like phenotypes",
          doi: "10.1080/19490976.2025.2508424"
        }
      ],
      patent: "유비오 보유 등록 특허: 제10-2835266호, 아커만시아 뮤시니필라 m3-2 균주 및 이의 용도 (2025)"
    },
    pipeline: {
      eyebrow: "Pipeline",
      title: "아커만시아, 프로바이오틱스를 넘어 의약품 개발까지",
      description: "식품과 의약품은 서로 다른 근거와 규제 경로를 따라 분리해 개발합니다.",
      labels: { target: "목표", path: "경로", stage: "단계" },
      tracks: [
        {
          brand: "EuVio HealthCare",
          logo: "/images/euvio-logo-healthcare.svg?v=12",
          name: "아커만시아 기능성 원료",
          target: "마음과 뇌 건강 소재",
          path: "한시적 식품원료 인정 → 기능성 원료 인정 (식약처)",
          stage: "개발 균주 선정 및 평가"
        },
        {
          brand: "EuVio Biotech",
          logo: "/images/euvio-logo-biotech.png",
          name: "엔지니어링 아커만시아 치료제 후보",
          target: "뇌신경 질환",
          path: "유전자 편집으로 설계한 아커만시아 후보",
          stage: "탐색 · 전임상 연구"
        }
      ],
      note: "의약품 프로그램은 연구 단계이며, 승인된 의약품이 아닙니다."
    },
    brand: {
      title: "일상으로 이어지는 아커만시아 과학",
      subtitle: "MindBiotics™",
      description: "MindBiotics™는 유비오의 아커만시아 연구를 바탕으로 한 EuVio HealthCare의 소비자 브랜드입니다. 출시를 준비하고 있습니다.",
      chips: ["아커만시아 연구 기반", "출시 준비 중"]
    },
    leadership: {
      title: "연구실의 발견을 세상의 가치로 바꾸는 ‘Lean & Deep’ 바이오 혁신",
      description: "EuVio는 6인의 교수가 보유한 마이크로바이옴, 신경생물학, 분자생물학, 바이오엔지니어링 전문성을 하나로 결합했습니다. 이 다학제적 협업 구조는 복잡한 난제를 통합적으로 해결하고, 기초 과학을 상업적 결과물로 바꾸는 시간을 획기적으로 단축합니다.\n\n우리는 불필요한 과정은 덜어내고(Lean) 과학적 깊이는 더하는(Deep) 철학을 고수합니다. 학술적 성과를 시장이 원하는 고임팩트 솔루션으로 가장 빠르고 정확하게 구현해냅니다."
    },
    contact: {
      title: "Contact Us",
      desc_line1: "미래를 혁신하는 바이오 기술에 동참하세요.",
      desc_line2: "파트너십 및 문의사항을 남겨주시면 답변해 드립니다.",
      headquarters: "(34134) 대전광역시 유성구 대학로 99, 충남대학교 생명과학동(N11) 609호",
      email: "euvio@euvio.co.kr",
      emailLabel: "이메일",
      addressLabel: "본사",
      form: {
        title: "협력 및 연구 문의",
        name: "이름",
        email: "이메일",
        org: "소속 (선택)",
        message: "문의 내용",
        consent: "문의 답변을 위해 이름, 이메일, 소속을 수집·이용하는 데 동의합니다. 수집한 정보는 1년간 보관 후 파기합니다.",
        submit: "보내기",
        sending: "보내는 중…",
        success: "문의가 접수되었습니다. 곧 답변드리겠습니다.",
        error: "전송에 실패했습니다. 아래 이메일로 직접 연락해 주세요:"
      }
    },
    footer: {
      rights: "유비오 주식회사 (EuVio Inc.) All rights reserved."
    }
  }
};

export type Language = 'en' | 'ko';
export type Translation = typeof translations.en;
