# Architecture / المعمارية — MURTAZA ENGINEERING & TECHNOLOGY LABS

**المطور مرتضى / Developer Mortada**

## English
- **Unified platform** (`murtaza-engineering-labs`): `index.html` plus small local notification scripts
  (`firebase-config.js`, `notifications.js`; no build step, no external libraries/CDN) holding the ten labs'
  data as the single source of truth. The dashboard (KPIs, donut, field bars,
  progress, event log) is computed live from that data; search/filter/sort
  re-render instantly; each card opens a modal with learning goals,
  experiments, core equations, model limits and the live lab link.
- **Each lab** is its own repository with a single bilingual `index.html`
  (Arabic RTL / English LTR), a prominent computed dashboard, real
  interactive experiments, CSV/JSON export, documented equations and model
  limits, and the Sabouna AI assistant (red ball, eyes follow the pointer;
  project/data answers local, general questions POST to the Sabouna service;
  never an API-key field).
- **Identity**: dark scientific theme (navy/charcoal, emerald/ice-blue/plasma
  violet), animated living-hero layer, credit «المطور مرتضى / Developer
  Mortada», contact footer (@hd34, +17633422732, +447576061496).
- **Publishing**: GitHub Pages per repository —
  `https://murtaza-omr.github.io/<repo>/` — plus a card on the GitHub profile
  and on Mortada Platform (https://murtaza-omr.github.io/).

| Code | Lab | Repository | Field |
|---|---|---|---|
| LAB 02 | GNSS Precision Research Lab | `lab-gnss-precision` | GNSS / Space |
| LAB 01 | UAV Flight Dynamics Simulator | `lab-uav-flight-dynamics` | Aerospace / UAV |
| LAB 03 | Cyber Range University | `lab-cyber-range` | Cybersecurity (defensive) |
| LAB 04 | AI Neural Network Visual Lab | `lab-ai-neural-network` | Artificial Intelligence |
| LAB 05 | Computer Architecture Simulator | `lab-computer-architecture` | Computer Engineering |
| LAB 06 | Robotics Engineering Lab | `lab-robotics` | Robotics |
| LAB 07 | Digital Signal Processing Lab | `lab-dsp` | Signal Processing |
| LAB 08 | Electronics Circuit Simulator | `lab-electronics-circuit` | Electronics |
| LAB 09 | Computer Vision Research Lab | `lab-computer-vision` | Computer Vision |
| LAB 10 | Aerospace Aerodynamics Research Lab | `lab-aerodynamics` | Aerospace / Aerodynamics |

## عربي
- **المنصة الموحدة** (`murtaza-engineering-labs`): ملف `index.html` مع سكربتات إشعارات محلية صغيرة
  (`firebase-config.js` و`notifications.js`؛ بلا خطوة بناء ولا مكتبات خارجية) يحمل بيانات المختبرات العشرة كمصدر
  وحيد للحقيقة. لوحة التحكم (مؤشرات ورسم دائري وأعمدة مجالات وتقدم وسجل
  أحداث) محسوبة حياً من تلك البيانات، والبحث/الفلترة/الفرز يعيد الرسم
  فوراً، وكل بطاقة تفتح تفاصيل: أهداف تعلم وتجارب ومعادلات أساسية وحدود
  نموذج ورابط المختبر الحي.
- **كل مختبر** مستودعه الخاص بملف `index.html` ثنائي اللغة (عربي RTL /
  إنجليزي LTR)، لوحة تحكم بارزة محسوبة، تجارب تفاعلية حقيقية، تصدير
  CSV/JSON، معادلات وحدود نموذج موثقة، ومساعد صابونة AI (كرة حمراء عيونها
  تتبع المؤشر؛ إجابات المشروع/البيانات محلية والأسئلة العامة عبر خدمة
  صابونة؛ بلا حقل مفتاح API أبداً).
- **الهوية**: ثيم علمي داكن (كحلي/فحمي، زمردي/سماوي ثلجي/بنفسجي بلازما)،
  طبقة بطل حية متحركة، اعتماد «المطور مرتضى / Developer Mortada»، تذييل
  تواصل (@hd34 والرقمان).
- **النشر**: GitHub Pages لكل مستودع + بطاقة بالملف الشخصي ومنصة المطور مرتضى.
