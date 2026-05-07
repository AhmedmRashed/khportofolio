export type Locale = "en" | "ar";

export type Copy = {
  nav: {
    about: string;
    programs: string;
    experience: string;
    bmi: string;
    pricing: string;
    gallery: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{ value: string; label: string }>;
    imageBadge: string;
  };
  about: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    highlights: Array<{ title: string; text: string }>;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{ title: string; text: string }>;
  };
  resume: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    workTitle: string;
    educationTitle: string;
    certificationsTitle: string;
    experience: Array<{ role: string; place: string; date: string }>;
    education: {
      degree: string;
      specialization: string;
      grade: string;
      university: string;
    };
    certifications: Array<{ title: string; text: string }>;
  };
  bmi: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    cardTitle: string;
    metricUnits: string;
    height: string;
    weight: string;
    yourBmi: string;
    labels: {
      underweight: string;
      healthy: string;
      overweight: string;
      obesity: string;
    };
    note: string;
    cta: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    description: string;
    recommended: string;
    requestPlan: string;
    plans: Array<{
      name: string;
      price: string;
      description: string;
      features: string[];
      highlighted: boolean;
    }>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{ title: string; className: string }>;
  };
  contact: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    name: string;
    email: string;
    location: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    send: string;
    whatsappLabel: string;
  };
  footer: {
    text: string;
  };
};

export const copy: Record<Locale, Copy> = {
  en: {
    nav: {
      about: "About",
      programs: "Programs",
      experience: "Experience",
      bmi: "BMI",
      pricing: "Pricing",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now"
    },
    hero: {
      eyebrow: "Apex Elite Performance",
      name: "Khalifa Mohamed",
      title: "Personal Trainer",
      description:
        "Licensed health and fitness expert creating exercise programs around each client's individual strengths, needs, and performance goals.",
      primaryCta: "Start Training",
      secondaryCta: "View Programs",
      metrics: [
        { value: "100+", label: "Clients Transformed" },
        { value: "5+", label: "Years Coaching" },
        { value: "1:1", label: "Custom Programs" }
      ],
      imageBadge:
        "Personal Trainer | Strength, endurance, nutrition, and individual assessment."
    },
    about: {
      eyebrow: "Meet The Coach",
      titleLead: "Master The",
      titleAccent: "Process",
      description:
        "I am a licensed health and fitness expert, and I specialize in creating exercise programs to fit each client's individual strengths and needs.",
      highlights: [
        {
          title: "Individual Assessment",
          text: "Programs are shaped around each client's strengths, needs, and goals."
        },
        {
          title: "Licensed Expert",
          text: "Health and fitness coaching with practical gym experience and structured planning."
        },
        {
          title: "Sports Training",
          text: "Bachelor's degree in Physical Education, specialization in Sports Training."
        }
      ]
    },
    services: {
      eyebrow: "Programs",
      title: "Elite Specializations",
      description:
        "Choose the coaching focus that matches your body, schedule, and ambition.",
      items: [
        {
          title: "Strength Training",
          text: "Compound lifts, progressive overload, and functional muscle development."
        },
        {
          title: "Endurance Training",
          text: "Conditioning plans that improve stamina, output, and recovery."
        },
        {
          title: "Nutrition Advice",
          text: "Clear food guidance for fat loss, muscle gain, and energy."
        },
        {
          title: "Nutritional Planning",
          text: "Daily nutrition structures tailored to your routine and preferences."
        },
        {
          title: "Motivational Coaching",
          text: "Accountability and discipline for consistency under pressure."
        },
        {
          title: "Fitness Programs",
          text: "Periodized plans with smart progressions and recovery."
        },
        {
          title: "Individual Assessment",
          text: "Tracking, body metrics, and movement quality analysis."
        },
        {
          title: "Technique",
          text: "Form correction and safer execution for stronger long-term results."
        }
      ]
    },
    resume: {
      eyebrow: "Resume",
      titleLead: "Experience, Education",
      titleAccent: "& Certifications",
      description:
        "A clear professional background across fitness training, sports training, and certified personal coaching.",
      workTitle: "Work Experience",
      educationTitle: "Education",
      certificationsTitle: "Certifications",
      experience: [
        {
          role: "Fitness Trainer",
          place: "Champions Fitness Gym",
          date: "5/2022 | 5/2023"
        },
        {
          role: "Health & Fitness Advisor",
          place:
            "The private gym at Department of Sports Training, Faculty of Physical Education, Assiut University",
          date: "5/2023 | 10/2023"
        },
        {
          role: "Fitness Trainer",
          place: "Nour Gym",
          date: "10/2023 | Present"
        }
      ],
      education: {
        degree: "Bachelor's degree in Physical Education",
        specialization: "Specialization in Sports Training",
        grade: "Grade: Very Good with Honors",
        university: "Assiut University"
      },
      certifications: [
        {
          title: "INSEP PRO",
          text: "A personal trainer course"
        },
        {
          title: "INSEP PRO",
          text: "A fitness trainer course"
        }
      ]
    },
    bmi: {
      eyebrow: "BMI Calculator",
      titleLead: "Know Your",
      titleAccent: "Baseline",
      description:
        "Use this quick calculator as a starting point. A real program still needs movement assessment, body composition context, and your exact goal.",
      cardTitle: "Body Mass Index",
      metricUnits: "Metric units: cm and kg",
      height: "Height",
      weight: "Weight",
      yourBmi: "Your BMI",
      labels: {
        underweight: "Underweight",
        healthy: "Healthy range",
        overweight: "Overweight",
        obesity: "Obesity range"
      },
      note:
        "BMI is a screening number, not a full diagnosis. For athletes, muscle mass can change the interpretation.",
      cta: "Get A Personal Assessment"
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Choose Your Plan",
      description:
        "Simple plan levels for different training needs. Final pricing can be confirmed after assessment.",
      recommended: "Recommended",
      requestPlan: "Request Plan",
      plans: [
        {
          name: "Beginner",
          price: "Starter",
          description:
            "For new trainees who need structure, technique, and consistency.",
          features: [
            "Initial assessment",
            "3 training days",
            "Basic nutrition guidance",
            "Weekly check-in"
          ],
          highlighted: false
        },
        {
          name: "Advanced",
          price: "Most Popular",
          description:
            "For serious transformation with progressive training and nutrition.",
          features: [
            "Custom periodized plan",
            "4-5 training days",
            "Meal planning",
            "Progress tracking"
          ],
          highlighted: true
        },
        {
          name: "Pro",
          price: "Elite",
          description:
            "For athletes and high-performance clients who want closer coaching.",
          features: [
            "1:1 coaching focus",
            "Advanced assessment",
            "Performance nutrition",
            "Priority WhatsApp support"
          ],
          highlighted: false
        }
      ]
    },
    gallery: {
      eyebrow: "Portfolio",
      title: "Result Gallery",
      description:
        "Image slots are ready for real client transformation photos, training sessions, and coach media.",
      items: [
        { title: "Training Focus", className: "md:col-span-2 md:row-span-2" },
        { title: "Strength Work", className: "" },
        { title: "Nutrition System", className: "" },
        { title: "Assessment", className: "" },
        { title: "Conditioning", className: "" }
      ]
    },
    contact: {
      eyebrow: "Contact",
      titleLead: "Join The",
      titleAccent: "Elite",
      description:
        "Send your goal, current level, and available training days. Khalifa can guide you toward the right plan.",
      name: "Name",
      email: "Email",
      location: "Dairout, Assiut City",
      formName: "Name",
      formEmail: "Email",
      formMessage: "Message",
      send: "Send Message",
      whatsappLabel: "Contact Khalifa Mohamed on WhatsApp"
    },
    footer: {
      text: "2026 Khalifa Mohamed. Elite performance coaching."
    }
  },
  ar: {
    nav: {
      about: "من أنا",
      programs: "البرامج",
      experience: "الخبرات",
      bmi: "مؤشر الكتلة",
      pricing: "الأسعار",
      gallery: "المعرض",
      contact: "التواصل",
      bookNow: "احجز الآن"
    },
    hero: {
      eyebrow: "اداء رياضي احترافي",
      name: "خليفة محمد",
      title: "مدرب شخصي",
      description:
        "خبير مرخص في الصحة واللياقة، أقدم برامج تدريبية مصممة حسب قوة كل عميل واحتياجاته وأهدافه البدنية.",
      primaryCta: "ابدأ التدريب",
      secondaryCta: "استعرض البرامج",
      metrics: [
        { value: "+100", label: "عميل حقق نتائج" },
        { value: "+5", label: "سنوات خبرة" },
        { value: "1:1", label: "برامج مخصصة" }
      ],
      imageBadge:
        "مدرب شخصي | قوة وتحمل وتغذية وتقييم فردي"
    },
    about: {
      eyebrow: "تعرف على المدرب",
      titleLead: "اتقن",
      titleAccent: "المنهج",
      description:
        "أنا خبير مرخص في الصحة واللياقة، ومتخصص في تصميم برامج تمرين تناسب نقاط القوة والاحتياجات الفردية لكل عميل.",
      highlights: [
        {
          title: "تقييم فردي",
          text: "يتم بناء البرنامج وفقًا لقدرات كل عميل واحتياجاته وأهدافه."
        },
        {
          title: "خبير مرخص",
          text: "توجيه صحي ورياضي مبني على خبرة عملية داخل الجيم وتخطيط منظم."
        },
        {
          title: "تدريب رياضي",
          text: "بكالوريوس تربية رياضية تخصص تدريب رياضي."
        }
      ]
    },
    services: {
      eyebrow: "البرامج",
      title: "التخصصات",
      description:
        "اختر نوع التدريب المناسب لهدفك ومستواك وجدولك اليومي.",
      items: [
        {
          title: "تدريب القوة",
          text: "تمارين مركبة وتدرج في الأحمال وبناء عضلي وظيفي."
        },
        {
          title: "تدريب التحمل",
          text: "برامج ترفع اللياقة والتحمل والاستشفاء."
        },
        {
          title: "نصائح غذائية",
          text: "توجيه غذائي واضح لخسارة الدهون أو زيادة العضلات والطاقة."
        },
        {
          title: "تخطيط غذائي",
          text: "تنظيم يومي للوجبات بما يناسب روتينك واحتياجاتك."
        },
        {
          title: "تحفيز ومتابعة",
          text: "دعم وانضباط ومتابعة للاستمرار وتحقيق الالتزام."
        },
        {
          title: "برامج لياقة",
          text: "خطط تدريب دورية بتدرج واضح واستشفاء مناسب."
        },
        {
          title: "تقييم فردي",
          text: "متابعة القياسات وتحليل الحركة وتحديد نقاط القوة والضعف."
        },
        {
          title: "تصحيح الأداء",
          text: "تحسين التقنية وتنفيذ التمرين بشكل أكثر أمانًا وفعالية."
        }
      ]
    },
    resume: {
      eyebrow: "السيرة المهنية",
      titleLead: "الخبرات والتعليم",
      titleAccent: "والشهادات",
      description:
        "نبذة واضحة عن الخلفية المهنية في التدريب واللياقة والتأهيل الرياضي.",
      workTitle: "الخبرات العملية",
      educationTitle: "التعليم",
      certificationsTitle: "الشهادات",
      experience: [
        {
          role: "مدرب لياقة",
          place: "Champions Fitness Gym",
          date: "5/2022 | 5/2023"
        },
        {
          role: "مستشار صحة ولياقة",
          place:
            "الجيم الخاص بقسم التدريب الرياضي، كلية التربية الرياضية، جامعة أسيوط",
          date: "5/2023 | 10/2023"
        },
        {
          role: "مدرب لياقة",
          place: "Nour Gym",
          date: "10/2023 | حتى الآن"
        }
      ],
      education: {
        degree: "بكالوريوس تربية رياضية",
        specialization: "تخصص تدريب رياضي",
        grade: "التقدير: جيد جدًا مع مرتبة الشرف",
        university: "جامعة أسيوط"
      },
      certifications: [
        {
          title: "INSEP PRO",
          text: "دورة مدرب شخصي"
        },
        {
          title: "INSEP PRO",
          text: "دورة مدرب لياقة"
        }
      ]
    },
    bmi: {
      eyebrow: "حاسبة مؤشر الكتلة",
      titleLead: "اعرف",
      titleAccent: "بدايتك",
      description:
        "استخدم هذه الحاسبة كبداية سريعة، لكن البرنامج الدقيق يحتاج تقييم حركة وقياسات جسم وهدف واضح.",
      cardTitle: "مؤشر كتلة الجسم",
      metricUnits: "الوحدات المستخدمة: سم وكجم",
      height: "الطول",
      weight: "الوزن",
      yourBmi: "مؤشرك الحالي",
      labels: {
        underweight: "نحافة",
        healthy: "معدل صحي",
        overweight: "زيادة وزن",
        obesity: "سمنة"
      },
      note:
        "مؤشر الكتلة أداة مبدئية فقط وليس تشخيصًا كاملاً، وقد يختلف تفسيره مع الرياضيين بسبب الكتلة العضلية.",
      cta: "احصل على تقييم شخصي"
    },
    pricing: {
      eyebrow: "الأسعار",
      title: "اختر خطتك",
      description:
        "مستويات مختلفة حسب احتياجك، ويمكن تأكيد السعر النهائي بعد التقييم.",
      recommended: "مقترحة",
      requestPlan: "اطلب الخطة",
      plans: [
        {
          name: "مبتدئ",
          price: "بداية",
          description:
            "لمن يبدأ رحلته ويحتاج تنظيمًا وتقنية صحيحة واستمرارية.",
          features: [
            "تقييم مبدئي",
            "3 أيام تدريب",
            "إرشاد غذائي أساسي",
            "متابعة أسبوعية"
          ],
          highlighted: false
        },
        {
          name: "متقدم",
          price: "الأكثر طلبًا",
          description:
            "لمن يريد تحولًا واضحًا مع تدريب متدرج وتغذية منظمة.",
          features: [
            "برنامج مخصص متدرج",
            "4-5 أيام تدريب",
            "تخطيط غذائي",
            "متابعة التقدم"
          ],
          highlighted: true
        },
        {
          name: "برو",
          price: "احترافي",
          description:
            "للرياضيين والعملاء الذين يريدون متابعة أقرب وأدق.",
          features: [
            "تركيز 1:1",
            "تقييم متقدم",
            "تغذية للأداء الرياضي",
            "أولوية على واتساب"
          ],
          highlighted: false
        }
      ]
    },
    gallery: {
      eyebrow: "البورتفوليو",
      title: "معرض النتائج",
      description:
        "مساحات جاهزة لصور التحولات الحقيقية وجلسات التدريب وصور المدرب.",
      items: [
        { title: "تركيز التدريب", className: "md:col-span-2 md:row-span-2" },
        { title: "تدريب القوة", className: "" },
        { title: "النظام الغذائي", className: "" },
        { title: "التقييم", className: "" },
        { title: "التحمل", className: "" }
      ]
    },
    contact: {
      eyebrow: "التواصل",
      titleLead: "انضم إلى",
      titleAccent: "النخبة",
      description:
        "أرسل هدفك ومستواك الحالي وعدد أيام التدريب المتاحة لك، وسأساعدك في اختيار الخطة المناسبة.",
      name: "الاسم",
      email: "البريد الإلكتروني",
      location: "ديروط، مدينة أسيوط",
      formName: "الاسم",
      formEmail: "البريد الإلكتروني",
      formMessage: "رسالتك",
      send: "إرسال الرسالة",
      whatsappLabel: "تواصل مع خليفة محمد عبر واتساب"
    },
    footer: {
      text: "2026 خليفة محمد. تدريب وأداء رياضي احترافي."
    }
  }
};
