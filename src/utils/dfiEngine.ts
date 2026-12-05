/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CatalogProfileTemplate,
  DfiMetadata,
  DfiMethodType,
  DfiReferenceLab,
  ResultFlag,
  TestParameter,
  TestProfile
} from '../types/lab';

export interface DfiReferenceTier {
  labelEn: string;
  labelAr: string;
  rangeText: string;
  min: number;
  max: number;
  fertilityPotentialEn: string;
  color: string;
  bgColor: string;
}

export interface DfiReferenceLabSpec {
  id: DfiReferenceLab;
  shortName: string;
  fullNameEn: string;
  nameAr: string;
  protocolCode: string;
  normalMax: number; // < 15 (or <= 15)
  moderateMax: number; // < 25 or < 30
  highThreshold: number; // >= 25 or >= 30
  hdsCutoff: number; // < 15
  referenceText: string;
  citation: string;
  tiers: DfiReferenceTier[];
}

export const DFI_REFERENCE_LABS: Record<DfiReferenceLab, DfiReferenceLabSpec> = {
  lifelabs: {
    id: 'lifelabs',
    shortName: 'LifeLabs',
    fullNameEn: 'LifeLabs Genetics & Andrology Reference Standard',
    nameAr: 'بروتوكول مختبرات LifeLabs المرجعي',
    protocolCode: 'LifeLabs Fertility / DFI Standard',
    normalMax: 15,
    moderateMax: 25,
    highThreshold: 30,
    hdsCutoff: 15,
    referenceText: '< 15% Optimal | 15 - 25% Moderate | > 25 - 30% Elevated | > 30% High Damage',
    citation: 'LifeLabs Reproductive & Andrology Reference Manual (SCD / SCSA Fertility Thresholds)',
    tiers: [
      {
        labelEn: 'Optimal / Normal DNA Integrity',
        labelAr: 'نسبة طبيعية مثالية (خصوبة عالية)',
        rangeText: '< 15%',
        min: 0,
        max: 14.99,
        fertilityPotentialEn: 'High Fertility Potential',
        color: '#059669',
        bgColor: '#ecfdf5'
      },
      {
        labelEn: 'Moderate / Borderline Fragmentation',
        labelAr: 'تكسير متوسط / حدي (خصوبة متوسطة)',
        rangeText: '15% – 25%',
        min: 15,
        max: 25,
        fertilityPotentialEn: 'Good to Fair Fertility Potential',
        color: '#d97706',
        bgColor: '#fffbeb'
      },
      {
        labelEn: 'Elevated DNA Fragmentation',
        labelAr: 'ارتفاع ملحوظ في تكسير الحمض النووي',
        rangeText: '> 25% – 30%',
        min: 25.01,
        max: 30,
        fertilityPotentialEn: 'Reduced Fertility Potential',
        color: '#ea580c',
        bgColor: '#fff7ed'
      },
      {
        labelEn: 'High / Severe DNA Damage',
        labelAr: 'تكسير مرتفع / شديد بالحمض النووي',
        rangeText: '> 30%',
        min: 30.01,
        max: 100,
        fertilityPotentialEn: 'Poor Prognosis (ART/ICSI Advised)',
        color: '#dc2626',
        bgColor: '#fef2f2'
      }
    ]
  },
  cleveland: {
    id: 'cleveland',
    shortName: 'Cleveland Clinic Lab',
    fullNameEn: 'Cleveland Clinic Laboratories — Andrology Center Protocol',
    nameAr: 'بروتوكول مختبرات كليفلاند كلينك (Cleveland Clinic Lab)',
    protocolCode: 'Cleveland Clinic Andrology / DFI Standard',
    normalMax: 15,
    moderateMax: 29.99,
    highThreshold: 30,
    hdsCutoff: 15,
    referenceText: '< 15% Normal (Low Damage) | 15 - 29% Moderate / Indeterminate | >= 30% Abnormal / High',
    citation: 'Cleveland Clinic Laboratories Andrology & Reproductive Tissue Guidelines (Agarwal et al.)',
    tiers: [
      {
        labelEn: 'Normal / Low Sperm DNA Damage',
        labelAr: 'سليم / تلف منخفض بالحمض النووي',
        rangeText: '< 15%',
        min: 0,
        max: 14.99,
        fertilityPotentialEn: 'Favorable Reproductive Outcome',
        color: '#059669',
        bgColor: '#ecfdf5'
      },
      {
        labelEn: 'Moderate / Gray Zone Fragmentation',
        labelAr: 'منطقة رمادية / تكسير متوسط',
        rangeText: '15% – 29%',
        min: 15,
        max: 29.99,
        fertilityPotentialEn: 'Intermediate (Assess ROS & Varicocele)',
        color: '#d97706',
        bgColor: '#fffbeb'
      },
      {
        labelEn: 'Abnormal / High DNA Fragmentation',
        labelAr: 'غير طبيعي / تكسير مرتفع للـ DNA',
        rangeText: '>= 30%',
        min: 30,
        max: 100,
        fertilityPotentialEn: 'Impaired Blastocyst & Pregnancy Risk',
        color: '#dc2626',
        bgColor: '#fef2f2'
      }
    ]
  },
  mayoclinic: {
    id: 'mayoclinic',
    shortName: 'Mayo Clinic Lab',
    fullNameEn: 'Mayo Clinic Laboratories — Sperm DNA Fragmentation Assay (SDFI)',
    nameAr: 'بروتوكول مختبرات مايو كلينك (Mayo Clinic Laboratories)',
    protocolCode: 'Mayo Clinic SDFI / SCSA® Reference',
    normalMax: 15,
    moderateMax: 24.99,
    highThreshold: 30,
    hdsCutoff: 15,
    referenceText: '<= 15% Excellent-Good | > 15 - < 25% Good-Fair | 25 - < 30% Fair-Poor | >= 30% Poor (Abnormal)',
    citation: 'Mayo Clinic Laboratories Test Catalog (SDFI — Sperm DNA Fragmentation Index & HDS)',
    tiers: [
      {
        labelEn: 'Excellent to Good Fertility Potential',
        labelAr: 'قدرة إخصاب ممتازة إلى جيدة (طبيعي)',
        rangeText: '<= 15%',
        min: 0,
        max: 15,
        fertilityPotentialEn: 'Excellent to Good Fertility Potential',
        color: '#059669',
        bgColor: '#ecfdf5'
      },
      {
        labelEn: 'Good to Fair Fertility Potential',
        labelAr: 'قدرة إخصاب جيدة إلى متوسطة',
        rangeText: '> 15% – < 25%',
        min: 15.01,
        max: 24.99,
        fertilityPotentialEn: 'Good to Fair Fertility Potential',
        color: '#d97706',
        bgColor: '#fffbeb'
      },
      {
        labelEn: 'Fair to Poor Fertility Potential',
        labelAr: 'قدرة إخصاب متوسطة إلى منخفضة',
        rangeText: '25% – < 30%',
        min: 25,
        max: 29.99,
        fertilityPotentialEn: 'Fair to Poor Fertility Potential',
        color: '#ea580c',
        bgColor: '#fff7ed'
      },
      {
        labelEn: 'Very Poor Fertility Potential (Abnormal)',
        labelAr: 'قدرة إخصاب ضعيفة جداً (غير طبيعي)',
        rangeText: '>= 30%',
        min: 30,
        max: 100,
        fertilityPotentialEn: 'Poor Fertility Potential (Abnormal)',
        color: '#dc2626',
        bgColor: '#fef2f2'
      }
    ]
  }
};

export interface DfiMethodSpec {
  id: DfiMethodType;
  labelEn: string;
  labelAr: string;
  techniqueDefault: string;
  principleEn: string;
  principleAr: string;
  cellsScoredDefault: number;
}

export const DFI_METHOD_PROTOCOLS: Record<DfiMethodType, DfiMethodSpec> = {
  manual: {
    id: 'manual',
    labelEn: 'Manual Assay (SCD / Halosperm Microscopy)',
    labelAr: 'الفحص المجهري اليدوي (SCD / Halosperm)',
    techniqueDefault: 'Manual Sperm Chromatin Dispersion (SCD / Halosperm® Microscopy)',
    principleEn:
      'Acid denaturation and controlled nuclear lysis followed by Diff-Quik / fluorescence microscopy of >= 300–500 spermatozoa. Intact DNA yields Large/Medium halos; fragmented DNA yields Small, Absent, or Degraded halos.',
    principleAr:
      'تحليل تشتت الكروماتين المجهري (SCD / Halosperm) عبر عد ٥٠٠ حيوان منوي: الهالات الكبيرة والمتوسطة تمثل حمضاً نووياً سليماً، بينما الهالات الصغيرة أو المنعدمة أو المتحللة تمثل تكسير الـ DNA.',
    cellsScoredDefault: 500
  },
  automated: {
    id: 'automated',
    labelEn: 'Automated Assay (SCSA® / Flow Cytometry)',
    labelAr: 'الفحص الآلي المتقدم (SCSA / Flow Cytometry)',
    techniqueDefault: 'Automated Flow Cytometry — Sperm Chromatin Structure Assay (SCSA®)',
    principleEn:
      'Multiparameter flow cytometric evaluation of 5,000–10,000 acridine orange-stained spermatozoa after low-pH DNA denaturation. Green fluorescence (FL1) reflects native dsDNA; Red fluorescence (FL3) quantifies denatured fragmented ssDNA (DFI%) and immature chromatin (HDS%).',
    principleAr:
      'قياس التدفق الخلوي الآلي (Flow Cytometry SCSA) لـ ٥٠٠٠–١٠٠٠٠ خلية منوية بصبغة Acridine Orange لقياس نسبة التكسير بدقة (DFI%) ونسبة عدم نضج الكروماتين (HDS%).',
    cellsScoredDefault: 5000
  }
};

export function isDfiProfile(profile?: { profileCode?: string; titleEn?: string; titleAr?: string } | null): boolean {
  if (!profile) return false;
  const code = (profile.profileCode || '').toUpperCase().trim();
  const en = (profile.titleEn || '').toLowerCase();
  const ar = (profile.titleAr || '').toLowerCase();

  return (
    code === 'DFI' ||
    code === 'DFI_MANUAL' ||
    code === 'DFI_AUTO' ||
    code === 'DFI_AUTOMATED' ||
    code === 'SDFI' ||
    code === 'SPERM_DNA' ||
    code === 'DNA_FRAGMENTATION' ||
    code === 'DNA_FRAGMENTATION_INDEX' ||
    en.includes('dna fragmentation') ||
    en.includes('fragmentation index') ||
    en.includes('halosperm') ||
    en.includes('scsa') ||
    /\bdfi\b/i.test(en) ||
    ar.includes('تكسير الحمض النووي') ||
    ar.includes('تفتت الحمض النووي') ||
    ar.includes('تجزؤ الحمض النووي')
  );
}

function parseParamNum(params: TestParameter[], matchers: string[]): number | null {
  for (const p of params) {
    const n = (p.name || '').toLowerCase();
    if (matchers.some(m => n.includes(m))) {
      const val = parseFloat(String(p.result || '').replace(/[^0-9.-]/g, ''));
      if (!isNaN(val)) return val;
    }
  }
  return null;
}

function parseParamText(params: TestParameter[], matchers: string[]): string {
  for (const p of params) {
    const n = (p.name || '').toLowerCase();
    if (matchers.some(m => n.includes(m))) {
      return String(p.result || '').trim();
    }
  }
  return '';
}

export function inferMethodType(profile?: Partial<TestProfile> | null): DfiMethodType {
  if (profile?.dfiMeta?.methodType) return profile.dfiMeta.methodType;
  const code = (profile?.profileCode || '').toUpperCase();
  if (code.includes('AUTO') || code === 'SDFI') return 'automated';
  if (code.includes('MANUAL')) return 'manual';

  const params = profile?.parameters || [];
  const methodText = parseParamText(params, ['method', 'assay platform', 'technique']);
  if (/flow|scsa|automated|cytometr/i.test(methodText)) return 'automated';
  if (/manual|scd|halosperm|microscop/i.test(methodText)) return 'manual';

  const hasAutoFields = params.some(p => /hds|stainability|fl1|fl3|moderate dfi|events analyzed/i.test(p.name || ''));
  if (hasAutoFields) return 'automated';

  return 'manual';
}

export function inferReferenceLab(profile?: Partial<TestProfile> | null): DfiReferenceLab {
  if (profile?.dfiMeta?.referenceLab) return profile.dfiMeta.referenceLab;
  const params = profile?.parameters || [];
  const labText = [
    parseParamText(params, ['reference lab', 'protocol', 'benchmark']),
    profile?.interpretation || '',
    profile?.comment || '',
    ...params.map(p => `${p.textReference || ''} ${p.method || ''}`)
  ].join(' ');

  if (/mayo/i.test(labText)) return 'mayoclinic';
  if (/cleveland|cliviland/i.test(labText)) return 'cleveland';
  return 'lifelabs';
}

export interface DfiEvaluation {
  methodType: DfiMethodType;
  methodSpec: DfiMethodSpec;
  referenceLab: DfiReferenceLab;
  labSpec: DfiReferenceLabSpec;
  assayTechnique: string;
  dfiPercent: number | null;
  intactPercent: number | null;
  hdsPercent: number | null;
  totalAnalyzed: number | null;
  largeHalo: number | null;
  mediumHalo: number | null;
  smallHalo: number | null;
  noHalo: number | null;
  degraded: number | null;
  moderateDfi: number | null;
  highDfi: number | null;
  sdDfi: number | null;
  abstinenceDays: string;
  tierStatus: 'normal' | 'moderate' | 'elevated' | 'high' | 'incomplete';
  tierLabelEn: string;
  tierLabelAr: string;
  fertilityPotentialEn: string;
  statusColor: string;
  badgeBg: string;
  hdsAbnormal: boolean;
  clinicalSummaryEn: string;
  clinicalSummaryAr: string;
  recommendations: string[];
}

export function extractDfiData(profile: Partial<TestProfile>): DfiEvaluation {
  const params = profile.parameters || [];
  const methodType = inferMethodType(profile);
  const methodSpec = DFI_METHOD_PROTOCOLS[methodType];
  const referenceLab = inferReferenceLab(profile);
  const labSpec = DFI_REFERENCE_LABS[referenceLab];

  const assayTechnique =
    profile.dfiMeta?.assayTechnique ||
    parseParamText(params, ['method', 'assay platform']) ||
    methodSpec.techniqueDefault;

  const abstinenceDays =
    profile.dfiMeta?.abstinenceDays ||
    parseParamText(params, ['abstinence']) ||
    '3 Days';

  const totalAnalyzed =
    profile.dfiMeta?.totalSpermAnalyzed ??
    parseParamNum(params, ['total spermatozoa', 'total events', 'sperm scored', 'events analyzed']) ??
    methodSpec.cellsScoredDefault;

  const largeHalo = profile.dfiMeta?.largeHaloPercent ?? parseParamNum(params, ['large halo']);
  const mediumHalo = profile.dfiMeta?.mediumHaloPercent ?? parseParamNum(params, ['medium halo']);
  const smallHalo = profile.dfiMeta?.smallHaloPercent ?? parseParamNum(params, ['small halo']);
  const noHalo = profile.dfiMeta?.noHaloPercent ?? parseParamNum(params, ['without halo', 'no halo', 'absent halo']);
  const degraded = profile.dfiMeta?.degradedPercent ?? parseParamNum(params, ['degraded', 'ghost']);

  const moderateDfi = profile.dfiMeta?.moderateDfiPercent ?? parseParamNum(params, ['moderate dfi']);
  const highDfi = profile.dfiMeta?.highDfiPercent ?? parseParamNum(params, ['high dfi population', 'high dfi']);
  const hdsPercent = profile.dfiMeta?.hdsPercent ?? parseParamNum(params, ['high dna stainability', 'hds']);
  const sdDfi = profile.dfiMeta?.sdDfi ?? parseParamNum(params, ['sd-dfi', 'standard deviation of dfi']);

  let dfiPercent = parseParamNum(params, ['dna fragmentation index', 'total dfi', 'dfi (%)', 'dfi %', 'dfi index']);
  if (dfiPercent === null) {
    // Fallback exact parameter name match
    const dfiParam = params.find(p => /\bdfi\b/i.test(p.name || '') && !/moderate|high|sd/i.test(p.name || ''));
    if (dfiParam) {
      const parsed = parseFloat(String(dfiParam.result || '').replace(/[^0-9.-]/g, ''));
      if (!isNaN(parsed)) dfiPercent = parsed;
    }
  }

  // Auto-derive DFI if component counts exist
  if (dfiPercent === null && methodType === 'manual') {
    const fragParts = [smallHalo, noHalo, degraded].filter((v): v is number => v !== null);
    if (fragParts.length > 0) {
      dfiPercent = Number(fragParts.reduce((a, b) => a + b, 0).toFixed(1));
    }
  } else if (dfiPercent === null && methodType === 'automated' && (moderateDfi !== null || highDfi !== null)) {
    dfiPercent = Number(((moderateDfi || 0) + (highDfi || 0)).toFixed(1));
  }

  let intactPercent = parseParamNum(params, ['intact dna', 'intact double-stranded', 'non-fragmented']);
  if (intactPercent === null && dfiPercent !== null) {
    intactPercent = Number(Math.max(0, 100 - dfiPercent).toFixed(1));
  }

  const hdsAbnormal = hdsPercent !== null && hdsPercent >= labSpec.hdsCutoff;

  let tierStatus: DfiEvaluation['tierStatus'] = 'incomplete';
  let tierLabelEn = 'Pending Quantitative Entry';
  let tierLabelAr = 'بانتظار إدخال قيمة التكسير (DFI%)';
  let fertilityPotentialEn = 'Incomplete Assay';
  let statusColor = '#64748b';
  let badgeBg = '#f8fafc';
  let clinicalSummaryEn = 'Please enter Sperm DNA Fragmentation Index (DFI %) or cell counts to generate reference-calibrated interpretation.';
  let clinicalSummaryAr = 'يرجى إدخال نسبة تكسير الحمض النووي (DFI%) أو عد الخلايا المجهري/الآلي لإصدار التقييم التشخيصي المرجعي.';
  let recommendations: string[] = [
    'Complete Semen Analysis (WHO 6th Edition)',
    'Hormonal Fertility Profile (FSH, LH, Total Testosterone, Estradiol, Prolactin)'
  ];

  if (dfiPercent !== null) {
    const isMayoInclusive = referenceLab === 'mayoclinic' ? dfiPercent <= 15 : dfiPercent < 15;
    if (isMayoInclusive) {
      tierStatus = 'normal';
      tierLabelEn = labSpec.tiers[0].labelEn;
      tierLabelAr = labSpec.tiers[0].labelAr;
      fertilityPotentialEn = labSpec.tiers[0].fertilityPotentialEn;
      statusColor = '#059669';
      badgeBg = '#ecfdf5';
      clinicalSummaryEn = `DNA Fragmentation Index (DFI = ${dfiPercent.toFixed(1)}%) falls within the optimal/normal reference threshold (${labSpec.tiers[0].rangeText}) per ${labSpec.shortName} criteria, indicating intact sperm chromatin packaging and high fertility potential${hdsAbnormal ? ` (Note: Elevated HDS ${hdsPercent}% indicates mild chromatin immaturity)` : ''}.`;
      clinicalSummaryAr = `نسبة تكسير الحمض النووي للحيوانات المنوية (${dfiPercent.toFixed(1)}%) تقع ضمن المعدل الطبيعي المثالي (${labSpec.tiers[0].rangeText}) طبقاً لبروتوكول ${labSpec.shortName}، مما يعكس سلامة المادة الوراثية للحيوان المنوي وكفاءة إخصاب مرتفعة.`;
      recommendations = [
        'Routine Andrology & WHO 6th Semen Correlation',
        'Maintain healthy antioxidant-rich lifestyle'
      ];
    } else if (dfiPercent <= (referenceLab === 'cleveland' ? 29.99 : 25)) {
      tierStatus = 'moderate';
      tierLabelEn = labSpec.tiers[1].labelEn;
      tierLabelAr = labSpec.tiers[1].labelAr;
      fertilityPotentialEn = labSpec.tiers[1].fertilityPotentialEn;
      statusColor = '#d97706';
      badgeBg = '#fffbeb';
      clinicalSummaryEn = `DNA Fragmentation Index (DFI = ${dfiPercent.toFixed(1)}%) demonstrates moderate/borderline sperm DNA damage (${labSpec.tiers[1].rangeText}) per ${labSpec.shortName} protocol. Associated with oxidative stress, subclinical varicocele, smoking, or heat exposure. Antioxidant therapy and targeted lifestyle correction may reduce DFI prior to conception or ART.`;
      clinicalSummaryAr = `نسبة تكسير الحمض النووي (${dfiPercent.toFixed(1)}%) تشير إلى تكسير متوسط/حدي (${labSpec.tiers[1].rangeText}) طبقاً لبروتوكول ${labSpec.shortName}. غالباً ما يرتبط بالإجهاد التأكسدي أو دوالي الخصية أو التدخين؛ يُنصح بمضادات الأكسدة وتقييم الذكورة قبل الإخصاب.`;
      recommendations = [
        'Scrotal Color Doppler Ultrasound (Varicocele Screening)',
        'Semen Culture & Sensitivity + Leukocytospermia Screen',
        'Hormonal Fertility Profile (FSH, LH, Total Testosterone, Estradiol)',
        'Repeat DFI after 8–12 weeks of antioxidant & lifestyle protocol'
      ];
    } else if (dfiPercent < 30 && referenceLab !== 'cleveland') {
      tierStatus = 'elevated';
      tierLabelEn = labSpec.tiers[2]?.labelEn || 'Elevated DNA Fragmentation';
      tierLabelAr = labSpec.tiers[2]?.labelAr || 'ارتفاع ملحوظ في تكسير الحمض النووي';
      fertilityPotentialEn = labSpec.tiers[2]?.fertilityPotentialEn || 'Reduced Fertility Potential';
      statusColor = '#ea580c';
      badgeBg = '#fff7ed';
      clinicalSummaryEn = `DNA Fragmentation Index (DFI = ${dfiPercent.toFixed(1)}%) is elevated (${labSpec.tiers[2]?.rangeText || '25–30%'}) per ${labSpec.shortName} standards, reflecting reduced natural & IUI fertility potential. Urological/Andrology evaluation for varicocele, genital tract infection, and oxidative stress is recommended; advanced sperm selection (PICSI / MACS / Microfluidic sorting) may benefit ART outcomes.`;
      clinicalSummaryAr = `ارتفاع ملحوظ في نسبة تكسير الحمض النووي (${dfiPercent.toFixed(1)}%) طبقاً لمعايير ${labSpec.shortName}، مما قد يقلل فرص الحمل الطبيعي أو التلقيح الصناعي البسيط. يُوصى بفحص دوالي الخصية وعلاج الإجهاد التأكسدي واستخدام تقنيات فرز الحيوانات المنوية بالحقن المجهري.`;
      recommendations = [
        'Andrology Consultation & Scrotal Doppler Ultrasound',
        'Seminal Oxidative Stress / ROS & Semen Culture',
        'Hormonal Profile (FSH, LH, Testosterone, Prolactin, TSH)',
        'Advanced Sperm Selection (MACS / PICSI / ZyMot Microfluidic) for ICSI'
      ];
    } else {
      tierStatus = 'high';
      const highTier = labSpec.tiers[labSpec.tiers.length - 1];
      tierLabelEn = highTier.labelEn;
      tierLabelAr = highTier.labelAr;
      fertilityPotentialEn = highTier.fertilityPotentialEn;
      statusColor = '#dc2626';
      badgeBg = '#fef2f2';
      clinicalSummaryEn = `DNA Fragmentation Index (DFI = ${dfiPercent.toFixed(1)}%) is markedly elevated (${highTier.rangeText}) per ${labSpec.shortName} reference criteria, indicating severe sperm chromatin fragmentation. Clinically associated with reduced natural conception, poor IUI success, impaired blastocyst development, and elevated risk of recurrent pregnancy loss. Comprehensive andrology workup and consideration of ICSI with physiological/microfluidic sperm selection or testicular sperm (TESE) if refractory are advised.`;
      clinicalSummaryAr = `ارتفاع شديد في نسبة تكسير الحمض النووي (${dfiPercent.toFixed(1)}%) طبقاً لمعايير ${labSpec.shortName}، ويرتبط إكلينيكياً بانخفاض فرص الإخصاب الطبيعي وتأخر تطور الأجنة وزيادة احتمالية الإجهاض المتكرر. يُوصى بتدخل طبي متخصص في أمراض الذكورة والنظر في تقنيات الحقن المجهري المتقدمة.`;
      recommendations = [
        'Urgent Andrology / Male Infertility Specialist Referral',
        'Scrotal Doppler Ultrasound (Varicocele Evaluation)',
        'Semen Culture & Sensitivity + Chlamydia/Mycoplasma PCR',
        'Full Male Fertility Hormones (FSH, LH, Total/Free Testosterone, E2, PRL)',
        'Consider Microfluidic Sperm Sorting / MACS / Testicular Sperm (TESE) in ART'
      ];
    }
  }

  return {
    methodType,
    methodSpec,
    referenceLab,
    labSpec,
    assayTechnique,
    dfiPercent,
    intactPercent,
    hdsPercent,
    totalAnalyzed,
    largeHalo,
    mediumHalo,
    smallHalo,
    noHalo,
    degraded,
    moderateDfi,
    highDfi,
    sdDfi,
    abstinenceDays,
    tierStatus,
    tierLabelEn,
    tierLabelAr,
    fertilityPotentialEn,
    statusColor,
    badgeBg,
    hdsAbnormal,
    clinicalSummaryEn,
    clinicalSummaryAr,
    recommendations
  };
}

/**
 * Generates DFI parameters dynamically according to Method (Manual vs Automated) and Reference Lab.
 */
export function buildDfiParameters(
  methodType: DfiMethodType,
  referenceLab: DfiReferenceLab,
  existingParams?: TestParameter[]
): Omit<TestParameter, 'id'>[] {
  const lab = DFI_REFERENCE_LABS[referenceLab];
  const methodSpec = DFI_METHOD_PROTOCOLS[methodType];

  const findExisting = (matcher: string): string => {
    if (!existingParams) return '';
    const found = existingParams.find(p => (p.name || '').toLowerCase().includes(matcher.toLowerCase()));
    return found ? found.result : '';
  };

  const dfiExisting = findExisting('dna fragmentation index');
  const intactExisting = findExisting('intact');
  const abstExisting = findExisting('abstinence') || '3 Days';

  const makeFlag = (res: string, min?: number, max?: number, textRef?: string): ResultFlag => {
    if (!res) return 'NORMAL';
    const num = parseFloat(res);
    if (isNaN(num)) return 'NORMAL';
    if (max !== undefined && num > max) return num >= lab.highThreshold ? 'PANIC_HIGH' : 'HIGH';
    if (min !== undefined && num < min) return 'LOW';
    if (textRef && /<\s*15/i.test(textRef) && num >= 15) {
      return num >= lab.highThreshold ? 'PANIC_HIGH' : 'HIGH';
    }
    return 'NORMAL';
  };

  if (methodType === 'manual') {
    return [
      {
        name: 'Assay Methodology / Platform',
        unit: 'Protocol',
        textReference: 'Manual SCD / Halosperm® Microscopy',
        method: 'Bright-Field / Fluorescence Microscopy (400x-1000x)',
        result: methodSpec.techniqueDefault,
        flag: 'NORMAL',
        notes: 'Manual Sperm Chromatin Dispersion (SCD)'
      },
      {
        name: 'Reference Laboratory Standard',
        unit: 'Guideline',
        textReference: lab.shortName,
        method: lab.protocolCode,
        result: `${lab.fullNameEn}`,
        flag: 'NORMAL',
        notes: lab.citation
      },
      {
        name: 'Abstinence Period',
        unit: 'Days',
        minNormal: 2,
        maxNormal: 5,
        textReference: '2 - 5 Days (WHO Recommended)',
        result: abstExisting,
        flag: 'NORMAL'
      },
      {
        name: 'Total Spermatozoa Scored',
        unit: 'Cells',
        minNormal: 300,
        maxNormal: 1000,
        textReference: '>= 300 - 500 Spermatozoa',
        result: findExisting('total spermatozoa') || '500',
        flag: 'NORMAL'
      },
      {
        name: 'Large Halo Spermatozoa (Intact DNA)',
        unit: '%',
        textReference: 'Non-Fragmented Chromatin',
        result: findExisting('large halo'),
        flag: 'NORMAL'
      },
      {
        name: 'Medium Halo Spermatozoa (Intact DNA)',
        unit: '%',
        textReference: 'Non-Fragmented Chromatin',
        result: findExisting('medium halo'),
        flag: 'NORMAL'
      },
      {
        name: 'Small Halo Spermatozoa (Fragmented DNA)',
        unit: '%',
        textReference: 'Fragmented DNA Component',
        result: findExisting('small halo'),
        flag: 'NORMAL'
      },
      {
        name: 'Without Halo Spermatozoa (Fragmented DNA)',
        unit: '%',
        textReference: 'Fragmented DNA Component',
        result: findExisting('without halo'),
        flag: 'NORMAL'
      },
      {
        name: 'Degraded / Ghost Spermatozoa',
        unit: '%',
        textReference: 'Severely Fragmented DNA',
        result: findExisting('degraded'),
        flag: 'NORMAL'
      },
      {
        name: 'Intact Sperm DNA (Non-Fragmented)',
        unit: '%',
        minNormal: 75,
        maxNormal: 100,
        textReference: '>= 85% Optimal | 71 - 85% Moderate | <= 70% Reduced',
        result: intactExisting,
        flag: makeFlag(intactExisting, 75, 100)
      },
      {
        name: 'DNA Fragmentation Index (DFI)',
        unit: '%',
        minNormal: 0,
        maxNormal: 14.9,
        panicHigh: lab.highThreshold,
        textReference: lab.referenceText,
        method: `Manual SCD (${lab.shortName} Cutoffs)`,
        result: dfiExisting,
        flag: makeFlag(dfiExisting, 0, 14.9, lab.referenceText),
        notes: 'DFI% = Small Halo% + Without Halo% + Degraded%'
      }
    ];
  }

  // Automated SCSA / Flow Cytometry
  return [
    {
      name: 'Assay Methodology / Platform',
      unit: 'Protocol',
      textReference: 'Automated SCSA® / Flow Cytometry',
      method: 'Acridine Orange Multiparameter Flow Cytometry',
      result: methodSpec.techniqueDefault,
      flag: 'NORMAL',
      notes: 'Automated Flow Cytometric DNA Integrity Analysis'
    },
    {
      name: 'Reference Laboratory Standard',
      unit: 'Guideline',
      textReference: lab.shortName,
      method: lab.protocolCode,
      result: `${lab.fullNameEn}`,
      flag: 'NORMAL',
      notes: lab.citation
    },
    {
      name: 'Abstinence Period',
      unit: 'Days',
      minNormal: 2,
      maxNormal: 5,
      textReference: '2 - 5 Days (WHO Recommended)',
      result: abstExisting,
      flag: 'NORMAL'
    },
    {
      name: 'Total Events Analyzed (Flow Cytometry)',
      unit: 'Events',
      minNormal: 5000,
      maxNormal: 20000,
      textReference: '>= 5,000 - 10,000 Sperm Events',
      result: findExisting('total events') || '5000',
      flag: 'NORMAL'
    },
    {
      name: 'Intact Double-Stranded DNA (Green FL1)',
      unit: '%',
      minNormal: 75,
      maxNormal: 100,
      textReference: '>= 85% Optimal | 71 - 85% Moderate | <= 70% Reduced',
      result: intactExisting,
      flag: makeFlag(intactExisting, 75, 100)
    },
    {
      name: 'Moderate DFI Population',
      unit: '%',
      textReference: 'Moderate Single-Stranded DNA Shift',
      result: findExisting('moderate dfi'),
      flag: 'NORMAL'
    },
    {
      name: 'High DFI Population',
      unit: '%',
      textReference: 'High Single-Stranded DNA Shift',
      result: findExisting('high dfi population'),
      flag: 'NORMAL'
    },
    {
      name: 'DNA Fragmentation Index (DFI)',
      unit: '%',
      minNormal: 0,
      maxNormal: 15,
      panicHigh: lab.highThreshold,
      textReference: lab.referenceText,
      method: `Automated Flow Cytometry (${lab.shortName} Cutoffs)`,
      result: dfiExisting,
      flag: makeFlag(dfiExisting, 0, 15, lab.referenceText),
      notes: 'Total DFI% = Moderate DFI% + High DFI%'
    },
    {
      name: 'High DNA Stainability (HDS - Immature Chromatin)',
      unit: '%',
      minNormal: 0,
      maxNormal: 14.9,
      textReference: `< ${lab.hdsCutoff}% Normal Chromatin Condensation | >= ${lab.hdsCutoff}% Immature Chromatin`,
      method: 'SCSA® Green Hyper-Fluorescence (FL1)',
      result: findExisting('high dna stainability'),
      flag: makeFlag(findExisting('high dna stainability'), 0, 14.9)
    },
    {
      name: 'Standard Deviation of DFI (SD-DFI)',
      unit: 'Units',
      minNormal: 0,
      maxNormal: 200,
      textReference: '< 200 (Chromatin Dispersion Width)',
      result: findExisting('sd-dfi'),
      flag: makeFlag(findExisting('sd-dfi'), 0, 200)
    }
  ];
}

/**
 * Generates High-Definition Standalone SVG Visualization for DFI Clinical Spectrum & Chromatin Integrity
 */
export function generateDfiSvgChart(evalData: DfiEvaluation, width = 680, height = 188): string {
  const dfi = evalData.dfiPercent;
  const intact = evalData.intactPercent;
  const hds = evalData.hdsPercent;

  // Risk bar geometry (0% to 50%+ scale)
  const barX = 36;
  const barW = width - 72;
  const barY = 58;
  const barH = 18;
  const maxScale = 50; // 0-50% visually mapped across full width; >50% clamps at right edge

  const pctToX = (val: number) => barX + (Math.min(Math.max(val, 0), maxScale) / maxScale) * barW;

  const x15 = pctToX(15);
  const x25 = pctToX(evalData.referenceLab === 'cleveland' ? 30 : 25);
  const x30 = pctToX(30);
  const xEnd = barX + barW;

  const pinX = dfi !== null ? pctToX(dfi) : null;
  const pinColor = evalData.statusColor;

  // Intact vs Fragmented bar (lower row)
  const splitY = 126;
  const splitH = 16;
  const splitW = width - 72;
  const intactVal = intact !== null ? Math.min(100, Math.max(0, intact)) : (dfi !== null ? Math.max(0, 100 - dfi) : 85);
  const fragVal = dfi !== null ? Math.min(100, Math.max(0, dfi)) : 15;
  const intactW = (intactVal / 100) * splitW;
  const fragW = Math.max(0, splitW - intactW);

  const methodBadge = evalData.methodType === 'manual' ? 'MANUAL SCD / HALOSPERM' : 'AUTOMATED SCSA / FLOW CYTOMETRY';

  return `
  <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; display: block; overflow: visible; font-family: 'Cairo', 'Inter', sans-serif;" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${width}" height="${height}" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />

    <!-- Header Title -->
    <text x="20" y="22" font-size="10.5" font-weight="900" fill="#0f172a">
      SPERM DNA FRAGMENTATION INDEX (DFI) — ${evalData.labSpec.shortName.toUpperCase()} CLINICAL SPECTRUM
    </text>
    <rect x="${width - 210}" y="9" width="190" height="17" rx="4" fill="#1e3a8a" />
    <text x="${width - 115}" y="20.5" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff" font-family="'JetBrains Mono', monospace">
      ${methodBadge}
    </text>

    <!-- Spectrum Label -->
    <text x="${barX}" y="44" font-size="8.5" font-weight="700" fill="#475569">
      DFI Clinical Risk Scale (0% – 50%+) · Patient DFI: ${dfi !== null ? `${dfi.toFixed(1)}%` : 'Pending'}
    </text>

    <!-- Risk Zones -->
    <rect x="${barX}" y="${barY}" width="${x15 - barX}" height="${barH}" rx="4" fill="#10b981" />
    ${evalData.referenceLab === 'cleveland' ? `
      <rect x="${x15}" y="${barY}" width="${x30 - x15}" height="${barH}" fill="#f59e0b" />
      <rect x="${x30}" y="${barY}" width="${xEnd - x30}" height="${barH}" rx="4" fill="#dc2626" />
    ` : `
      <rect x="${x15}" y="${barY}" width="${x25 - x15}" height="${barH}" fill="#f59e0b" />
      <rect x="${x25}" y="${barY}" width="${x30 - x25}" height="${barH}" fill="#f97316" />
      <rect x="${x30}" y="${barY}" width="${xEnd - x30}" height="${barH}" rx="4" fill="#dc2626" />
    `}

    <!-- Zone Labels inside bar -->
    <text x="${(barX + x15) / 2}" y="${barY + 12}" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff">Optimal (&lt;15%)</text>
    ${evalData.referenceLab === 'cleveland' ? `
      <text x="${(x15 + x30) / 2}" y="${barY + 12}" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff">Moderate (15–29%)</text>
    ` : `
      <text x="${(x15 + x25) / 2}" y="${barY + 12}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ffffff">Moderate (15–25%)</text>
      <text x="${(x25 + x30) / 2}" y="${barY + 12}" text-anchor="middle" font-size="7" font-weight="800" fill="#ffffff">25–30%</text>
    `}
    <text x="${(x30 + xEnd) / 2}" y="${barY + 12}" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff">High / Abnormal (&gt;=30%)</text>

    <!-- Cutoff Ticks -->
    <line x1="${barX}" y1="${barY + barH}" x2="${barX}" y2="${barY + barH + 5}" stroke="#64748b" stroke-width="1" />
    <text x="${barX}" y="${barY + barH + 15}" text-anchor="middle" font-size="8" font-family="'JetBrains Mono', monospace" fill="#475569">0%</text>

    <line x1="${x15}" y1="${barY - 3}" x2="${x15}" y2="${barY + barH + 5}" stroke="#0f172a" stroke-width="1.2" />
    <text x="${x15}" y="${barY + barH + 15}" text-anchor="middle" font-size="8" font-weight="700" font-family="'JetBrains Mono', monospace" fill="#0f172a">15%</text>

    ${evalData.referenceLab !== 'cleveland' ? `
      <line x1="${x25}" y1="${barY - 3}" x2="${x25}" y2="${barY + barH + 5}" stroke="#0f172a" stroke-width="1.2" />
      <text x="${x25}" y="${barY + barH + 15}" text-anchor="middle" font-size="8" font-weight="700" font-family="'JetBrains Mono', monospace" fill="#0f172a">25%</text>
    ` : ''}

    <line x1="${x30}" y1="${barY - 3}" x2="${x30}" y2="${barY + barH + 5}" stroke="#991b1b" stroke-width="1.4" />
    <text x="${x30}" y="${barY + barH + 15}" text-anchor="middle" font-size="8" font-weight="800" font-family="'JetBrains Mono', monospace" fill="#991b1b">30%</text>

    <line x1="${xEnd}" y1="${barY + barH}" x2="${xEnd}" y2="${barY + barH + 5}" stroke="#64748b" stroke-width="1" />
    <text x="${xEnd}" y="${barY + barH + 15}" text-anchor="end" font-size="8" font-family="'JetBrains Mono', monospace" fill="#475569">50%+</text>

    <!-- Patient Pin -->
    ${pinX !== null ? `
      <g>
        <line x1="${pinX}" y1="${barY - 9}" x2="${pinX}" y2="${barY + barH + 2}" stroke="#0f172a" stroke-width="2.2" />
        <polygon points="${pinX},${barY - 2} ${pinX - 5},${barY - 10} ${pinX + 5},${barY - 10}" fill="${pinColor}" stroke="#0f172a" stroke-width="1" />
        <rect x="${Math.min(Math.max(pinX - 24, barX), xEnd - 48)}" y="${barY - 27}" width="48" height="16" rx="4" fill="${pinColor}" />
        <text x="${Math.min(Math.max(pinX, barX + 24), xEnd - 24)}" y="${barY - 16}" text-anchor="middle" font-size="9" font-weight="800" font-family="'JetBrains Mono', monospace" fill="#ffffff">${dfi!.toFixed(1)}%</text>
      </g>
    ` : ''}

    <!-- Chromatin Integrity Split Bar -->
    <text x="${barX}" y="${splitY - 6}" font-size="8.5" font-weight="800" fill="#0f172a">
      Sperm Chromatin Integrity Breakdown: Intact DNA (${dfi !== null ? `${intactVal.toFixed(1)}%` : '—'}) vs. Fragmented DNA (${dfi !== null ? `${fragVal.toFixed(1)}%` : '—'})${hds !== null ? `  |  HDS Immature Chromatin: ${hds.toFixed(1)}% (${hds < evalData.labSpec.hdsCutoff ? 'Normal <15%' : 'Elevated >=15%'})` : ''}
    </text>
    <rect x="${barX}" y="${splitY}" width="${intactW}" height="${splitH}" rx="3" fill="#0ea5e9" />
    ${fragW > 0 ? `<rect x="${barX + intactW}" y="${splitY}" width="${fragW}" height="${splitH}" rx="3" fill="${dfi !== null && dfi >= 30 ? '#dc2626' : '#f43f5e'}" />` : ''}

    <!-- Bottom Legend -->
    <rect x="${barX}" y="${splitY + 24}" width="10" height="8" rx="2" fill="#0ea5e9" />
    <text x="${barX + 14}" y="${splitY + 31}" font-size="8" font-weight="700" fill="#334155">Intact Sperm DNA (${dfi !== null ? `${intactVal.toFixed(1)}%` : '—'})</text>

    <rect x="${barX + 165}" y="${splitY + 24}" width="10" height="8" rx="2" fill="#f43f5e" />
    <text x="${barX + 179}" y="${splitY + 31}" font-size="8" font-weight="700" fill="#334155">Fragmented DNA / DFI (${dfi !== null ? `${fragVal.toFixed(1)}%` : '—'})</text>

    <text x="${xEnd}" y="${splitY + 31}" text-anchor="end" font-size="7.8" font-weight="700" fill="#64748b">
      Ref: ${evalData.labSpec.fullNameEn}
    </text>
  </svg>`;
}

/**
 * Generates Structured Reference Lab Protocol & Assay Interpretation Block for the A4 Report
 */
export function generateDfiProtocolHtml(evalData: DfiEvaluation): string {
  const tierRows = evalData.labSpec.tiers
    .map(t => {
      const isActive =
        evalData.dfiPercent !== null &&
        evalData.dfiPercent >= t.min &&
        evalData.dfiPercent <= t.max;
      return `
        <tr style="${isActive ? `background:${t.bgColor}; font-weight:800;` : ''}">
          <td style="padding: 2.5px 6px; border-bottom: 1px solid #e2e8f0; font-family: 'JetBrains Mono', monospace; color: ${t.color}; font-weight: 800;">${t.rangeText}</td>
          <td style="padding: 2.5px 6px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${t.labelEn}${isActive ? '  ◀ [PATIENT RESULT]' : ''}</td>
          <td style="padding: 2.5px 6px; border-bottom: 1px solid #e2e8f0; color: #475569;">${t.fertilityPotentialEn}</td>
        </tr>
      `;
    })
    .join('');

  return `
  <div class="rt-dfi-protocol" style="margin-top: 2.5mm; margin-bottom: 2.5mm; background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 2.5mm 3.5mm; page-break-inside: avoid; break-inside: avoid;">
    <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #cbd5e1; padding-bottom: 1.5mm; margin-bottom: 2mm;">
      <div style="font-weight: 900; font-size: 10px; color: #0f172a;">
        🧬 SPERM DNA FRAGMENTATION INDEX (DFI) — METHODOLOGY &amp; REFERENCE BENCHMARK
      </div>
      <span style="font-size: 8px; font-weight: 800; background: #881337; color: #ffffff; padding: 1.5px 7px; border-radius: 3px; font-family: 'JetBrains Mono', monospace;">
        ${evalData.labSpec.shortName.toUpperCase()} · ${evalData.methodType === 'manual' ? 'MANUAL SCD' : 'AUTOMATED SCSA'}
      </span>
    </div>

    <div style="display: grid; grid-template-columns: 1.05fr 1.25fr; gap: 3mm; font-size: 8px; line-height: 1.45; color: #334155;">
      <div>
        <div style="font-weight: 800; color: #1e3a8a; margin-bottom: 1mm;">
          🔬 Assay Technique (${evalData.methodType === 'manual' ? 'Manual Microscopy' : 'Automated Flow Cytometry'}):
        </div>
        <div style="margin-bottom: 1.2mm;"><b>Platform:</b> ${evalData.assayTechnique}</div>
        <div style="color: #475569;">${evalData.methodSpec.principleEn}</div>
        <div style="margin-top: 1.2mm; font-size: 7.5px; color: #64748b;">
          <b>Reference Standard:</b> ${evalData.labSpec.citation}
        </div>
      </div>

      <div>
        <div style="font-weight: 800; color: #881337; margin-bottom: 1mm;">
          📊 ${evalData.labSpec.shortName} Interpretation Thresholds:
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 7.6px; background: #ffffff; border: 1px solid #e2e8f0;">
          <thead>
            <tr style="background: #0f172a; color: #ffffff;">
              <th style="padding: 2.5px 6px; text-align: left;">DFI %</th>
              <th style="padding: 2.5px 6px; text-align: left;">Clinical Category</th>
              <th style="padding: 2.5px 6px; text-align: left;">Fertility Potential</th>
            </tr>
          </thead>
          <tbody>
            ${tierRows}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

/**
 * Standard Catalog Templates for DFI (Unified, Manual, Automated)
 */
export const DFI_CATALOG_TEMPLATE: CatalogProfileTemplate = {
  code: 'DFI',
  titleEn: 'Sperm DNA Fragmentation Index (DFI) — Manual & Automated',
  titleAr: 'تحليل تكسير الحمض النووي للحيوانات المنوية (DNA Fragmentation Index - DFI)',
  category: 'Andrology & Fertility',
  sampleType: 'Fresh Semen Ejaculate (2 - 5 Days Abstinence)',
  profilePrice: 950,
  defaultInterpretation:
    'Sperm DNA Fragmentation Index (DFI) assessed per LifeLabs / Cleveland Clinic / Mayo Clinic reference criteria. Values < 15% represent optimal sperm DNA integrity and favorable fertility potential.',
  parameters: buildDfiParameters('manual', 'lifelabs') as Omit<TestParameter, 'id' | 'result' | 'flag'>[]
};

export const DFI_MANUAL_CATALOG_TEMPLATE: CatalogProfileTemplate = {
  code: 'DFI_MANUAL',
  titleEn: 'Sperm DNA Fragmentation Index (DFI) — Manual SCD / Halosperm',
  titleAr: 'تكسير الحمض النووي للحيوانات المنوية (فحص مجهري يدوي - SCD / Halosperm)',
  category: 'Andrology & Fertility',
  sampleType: 'Fresh Semen Ejaculate (2 - 5 Days Abstinence)',
  profilePrice: 850,
  defaultInterpretation:
    'Manual Sperm Chromatin Dispersion (SCD / Halosperm) analysis evaluating >= 500 spermatozoa. DFI < 15% indicates intact chromatin structure.',
  parameters: buildDfiParameters('manual', 'lifelabs') as Omit<TestParameter, 'id' | 'result' | 'flag'>[]
};

export const DFI_AUTO_CATALOG_TEMPLATE: CatalogProfileTemplate = {
  code: 'DFI_AUTO',
  titleEn: 'Sperm DNA Fragmentation Index (DFI) — Automated SCSA Flow Cytometry',
  titleAr: 'تكسير الحمض النووي للحيوانات المنوية (فحص آلي بالتدفق الخلوي - SCSA / Flow Cytometry)',
  category: 'Andrology & Fertility',
  sampleType: 'Fresh / Cryopreserved Semen (2 - 5 Days Abstinence)',
  profilePrice: 1250,
  defaultInterpretation:
    'Automated Sperm Chromatin Structure Assay (SCSA) by Flow Cytometry (5,000+ sperm events) calibrated to Mayo Clinic / Cleveland Clinic / LifeLabs reference cutoffs.',
  parameters: buildDfiParameters('automated', 'mayoclinic') as Omit<TestParameter, 'id' | 'result' | 'flag'>[]
};
