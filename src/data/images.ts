export interface ImageAsset {
  src: string;
  alt: {
    en: string;
    ar: string;
  };
  fallbackGradient: string;
}

export const IMAGES = {
  heroTerrace: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH4BjPzcpcT0pnLH9CWDD8_EP2OLWW5IJ8bCbWn6zRYtSDG-QoB-TqCleDSCBepJV1FejrB1QKHCX2bwtVa8sIii80zIfjNECuJI9qC319IxJ7wfYGpMwsf2bUnUj5Hk3xSnQW4cUWP59oF1e6IkofDo6aH0S0jR9_VleIgpBdNU5p8bga5M-wxhMGCvngbWm2SB2c8e6VV6DWg07ehzrIkj9LZfUODI7TlduYdCOC',
    alt: {
      en: 'Sunlit open-air rooftop restaurant terrace of High Garden in Amman with warm timber pergola, lush climbing ivy, rattan chairs, and expansive blue sky views over the city.',
      ar: 'التراس المفتوح لمطعم هاي جاردن في عمّان مع العريشة الخشبية الدافئة والنباتات المتسلقة وإطلالة بانورامية على سماء المدينة.',
    },
    fallbackGradient: 'from-[#1c3524] via-[#334c3a] to-[#99461c]',
  },
  heroMobile: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjCXRCq5moMfIU9AG3j6vWY5i4mfT9D1H1BpBzS5cPIvThQp5DYGAfWpg6_3JVakF7OP1wC7JAuTm0KHAixE8IpkQWk9KKz6MU4cXhhwoIHQBIv4JiBxpIGEgUcGGX5-HJo-O6g87d8mzv9mgIpK_6Mo3o5cmIIKCxHHh09CyJrQNR87iJ47hy8cuNRnatdnjzYCyzBnQcHNfUwT89g_BmZFJdyiKtYuNakwe_n4VcVlUIdZe0aAJgUg',
    alt: {
      en: 'High Garden rooftop pergola with sweeping Jabal Amman views and lush greenery',
      ar: 'عريشة هاي جاردن روف توب بإطلالة واسعة على جبل عمّان والمساحات الخضراء',
    },
    fallbackGradient: 'from-[#062010] via-[#1c3524] to-[#99461c]',
  },
  botanicalOasis: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXWeO9h3rOK7hxLO6TKvmyLX_NN1ZqbXWnR-BzlSSlhInvVIbtSPdYC9YoS4_QWHBJoQ8Ntd-fnV0SYgnwZ6I_MHdO2A2lEmvV5CI9STXtwGOqP0ru_L468UwC6R5SYDn-vcS1aRbE6DD3SBCN8gJI7tUUQQEwwQK_gOEe19JZBOW2Yv1bH_wF20lKhwcNy4t_UdkfAb7TYsajJ2oJvMAPTe51uhSyTNIABD-0dtRi-tNgVjKepbyoDA',
    alt: {
      en: 'High Garden illuminated botanical sign surrounded by lush climbing vines and warm lanterns',
      ar: 'شعار هاي جاردن المضيء محاط بالنباتات الخضراء المتسلقة والفوانيس الدافئة',
    },
    fallbackGradient: 'from-[#062010] via-[#1c3524] to-[#4a6451]',
  },
  twilightNights: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-iOdrsZaTDbeEyclJrlO4slLOoIyl9cY0o2hpF1oVdO9vAiyv7qyKt-jNlmVq_XofwapzpHqnohl1uarYnHoR3gPfieY59IB2i9HZ6dLoYNflVRSkaoxa5qTW8mUOeV1WOrov08GbGP235NTVez1mhGtPXtoh3SfqrhscVCb3paZcsZwh8AjgXgHAiJnkOO-jdKtXxh0vki9Aa7MLq5kc3k50BbVP9DigcJDsod49hMlJct8y9YfHrQ',
    alt: {
      en: 'High Garden rooftop at night glowing with golden fairy lights, stylish table settings, and cocktail bar ambiance',
      ar: 'روف توب هاي جاردن ليلاً متألقاً بالأضواء الساحرة والجلسات الراقية',
    },
    fallbackGradient: 'from-[#281800] via-[#432b00] to-[#99461c]',
  },
  culinaryArtistry: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByvy_KVlv3WeiSBfhvoMPiMghTzBkIwwNNX7mNpohztmCvBBXilVrRYSwH-P7jZw_VYM94kKXpRuY0MfFr5HftS6qTcsii7-5lf_cxNRsOjMBabPbzATVTVhadA7bZP_96iogsdwM9MlVQM7erM0K0YqCQ8v3STagOMawRHJF5PSIff4pwBjIhD8Fdvk5lWhaRNRV6OmpyjMZKPXlb0zSfWw4SvcQdMNE5JYgNaxlu',
    alt: {
      en: 'Artisanal dining table at High Garden with herb butter grilled beef tenderloin, roasted vegetables, and signature layered passion fruit mocktail',
      ar: 'طاولة طعام مميزة في هاي جاردن مع شريحة لحم تندرلوين مشوية وموكتيل الباشن فروت المنعش',
    },
    fallbackGradient: 'from-[#432b00] via-[#762c02] to-[#99461c]',
  },
  breakfastSpread: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABQD5eMmmwskUQ-0FQVyiCRFJOxxBEwePdAkUU5wXdcj6c3vERU8_rEahCBF_1MQ1CRq_OvETPsy8vqmHTL94L4YojTdaZRSrnLvFJQbLr2YhQR9-3ukAL_Dxx3XrxMtzg6_FBRIbzTULdflep9E8rN8iKiQITl3HTyL4vwsh6MoC3Ijidc-iPGyYGFK5W_md8DXc7fUO9dAHYQt2x74MbW-KT9KVnDttv1umhYF1A',
    alt: {
      en: 'Lavish Levantine rooftop breakfast spread at High Garden with creamy hummus, moutabal, fresh zaatar, olives, warm flatbreads, and mint tea',
      ar: 'مائدة فطور شرقية فاخرة في هاي جاردن مع أطباق الحمص والمتبل والزعتر والخبز الطازج والشاي بالنعناع',
    },
    fallbackGradient: 'from-[#432b00] via-[#99461c] to-[#be8f47]',
  },
  tenderloin: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXKysW3YKw-HNQesrYtlcrJxrcmFxKInuYicRUxTjLXfor3PQCyBE8sQtn9jej9RCdG5eOM7TuJDRzfSPFxK_m058p5Q0T94Sr_AnOEmfd2676FV06yg2IrazH0AvF4qYDsqzotYcg81fUr0WoVFSBeBp1NiktYHMsQ4ox1_QZPi_lBvOqTL9JOdly3QCmNcq7-66ZV6zhsMwOFA9VXSOEtHNEVjHajrA24FLUjemR6rk-sE_htBvEmQ',
    alt: {
      en: 'Succulent grilled beef tenderloin steak garnished with fresh rosemary sprig, served with velvety mashed potatoes, roasted vegetables, and peppercorn sauce',
      ar: 'شريحة لحم تندرلوين مشوية مع إكليل الجبل والخضار المشوية وبوريه البطاطا الناعمة',
    },
    fallbackGradient: 'from-[#281800] via-[#762c02] to-[#99461c]',
  },
  crispyBites: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpzVwHuoEUdfQ27ZRbbWPrrEfPFlpWu65NpleUUv-QWw62GJlod6yCYiUN3w2NMcULIzuh-Dxv0XKTtCTylKcQ2WeSCFMNH9VPcZF7wHAhldpFlWtqBMS5pdp9ZB07ilehvza71LdvvQdBWEecEMFpw-XAGyzsN1FLtdnyZBOimeTO4dDuqPAr4iKpnpJenNEYXFuMGkkao7s17rj5Xhx_9gy9LYAgqpPQgZIUseEK3d3KVyizUzPCng',
    alt: {
      en: 'Golden crispy appetizer tenders and bites served with smoked honey mustard and chimichurri dipping sauces',
      ar: 'أصابع الدجاج الذهبية المقرمشة مع صوصات التغميس الشهية',
    },
    fallbackGradient: 'from-[#614000] via-[#99461c] to-[#be8f47]',
  },
  botanicalElixir: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq2zX4M64B5Vq6HDC9vfHVWoUrJ36gKqrCh2tw3eCait1vhkFa5qg-1c5i2WTNf78Nx_7hECd4YCoeqTlBUc3HWJt2jJmWufUBC_QlRyuq2ums2IACrqE7B4m6TmrRcIKoe1vFxrt_FgILyvcO7WvqSj2r3987GMtsbfUfA9Y4ubSSmvFjKKLTLZlL8ZE8ye7IcH0lmkUbsDbY1TY3WhFp8nq2OgHqi_0taDJu-YA5',
    alt: {
      en: 'Signature High Garden layered passion fruit and wild blackberry botanical mocktail with fresh mint in a stemmed crystal glass',
      ar: 'موكتيل إكسير هاي جاردن بطبقات الباشن فروت والتوت البري والنعناع الطازج',
    },
    fallbackGradient: 'from-[#432b00] via-[#99461c] to-[#f2be71]',
  },
  locationMap: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpyzpbcsX87C24lHl58oh_qi9wm8Pu4hEDhJsc9KU5AX4l2Tq5f8npf2XU04fmimMyo23PI6H5w51sa-4_-WrGNnnawiNLsqsp0LD7MDw_fRR2x3XjUNM_iGlYo2ToAS3uxZUkOVmPQ5rsy3L225JdhNQ_vU8K2P8MR_ndL-f7-M40PxwXkM26GjsrmWnlUrpncgj0FM3M5US6GqwiCAdyeh5vZqgwWmtYuhLFt15',
    alt: {
      en: 'Location map of High Garden Rooftop at 5th Circle, Jabal Amman, Jordan',
      ar: 'خريطة موقع هاي جاردن روف توب في الدوار الخامس، جبل عمّان، الأردن',
    },
    fallbackGradient: 'from-[#1c3524] via-[#4a6451] to-[#ebe8e2]',
  },
  tripadvisorBadge: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwp9BL8WaWiod9tsPmmus0PtZt89TiAOOaXl6Bv9r292UajPyD6Z9yNZRY_35KCg5jkeJMdvlt9oIQh06eEP5bIaHeLTcdPSLDkzwNq1gMZ5GEk9aRmyF4lraS5-gOn8nuKhXklQBZ3v7vAObsW47HizIMty96-4YQj5646bnEJU2yhN6vLIIJ8Njn5egrhhWYFoDdt1JCI2fyDWxdEJI-dDev7pmY0YMFPJIBIY5c7034BUFJo1K3sA',
    alt: {
      en: 'Tripadvisor 2023 Travelers Choice Top 10% Restaurants Worldwide seal',
      ar: 'شعار جائزة اختيار المسافرين 2023 من تريب أدفايزر ضمن أفضل 10% عالمياً',
    },
    fallbackGradient: 'from-[#ccead1] via-[#f0eee8] to-[#ffddb1]',
  },
} as const;
