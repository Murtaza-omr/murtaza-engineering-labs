# MURTAZA ENGINEERING & TECHNOLOGY LABS

**المبرمج مرتضى / Programmer Mortada** · Developer: MURTAZA

منصة موحدة لعشرة مختبرات هندسية جامعية تفاعلية تُبنى وتُنشَر واحداً بعد واحد حسب جدول معتمد، مع لوحة تحكم محسوبة فعلياً من بيانات المختبرات، بحث وفلترة وفرز فوري، تفاصيل ومعادلات وحدود نموذج لكل مختبر، تصدير CSV/JSON، ومساعد صابونة AI داخل المنصة.

A unified platform for ten interactive university engineering labs, built and published one by one on an approved schedule, with a dashboard computed live from the labs' data, instant search/filter/sort, per-lab details with equations and model limits, CSV/JSON export, and the Sabouna AI assistant inside.

- **المعاينة المتوقعة / Expected preview:** https://murtaza-omr.github.io/murtaza-engineering-labs/
- **المستودع المخطط / Planned repository:** `murtaza-engineering-labs`

## طريقة الاستخدام — عربي

1. افتح رابط المعاينة؛ لوحة التحكم في الأعلى تعرض أعداداً محسوبة من بيانات المختبرات العشرة (الكل، المنشور حياً، المجدول، نسبة الاكتمال، المعروض بعد الفلترة) وعدّاداً حياً للمختبر التالي بتوقيت بغداد.
2. ابحث في خانة البحث باسم مختبر أو مجال أو مستودع (تقبل الكتابة بلا همزات/تشكيل)، وفلتر بالمجال والحالة، وافرز بترتيب الجدول أو الموعد أو الاسم — اللوحة والرسوم والبطاقات تتحدث فوراً.
3. اضغط أي بطاقة مختبر لترى أهداف التعلم والتجارب المخططة والمعادلات الأساسية وحدود النموذج وموعدِه ومستودعه المخطط.
4. صدّر حالة المختبرات المعروضة حالياً CSV أو JSON، أو انسخ ملخص المختبرات العشرة كاملاً نصياً.
5. بدّل اللغة بين العربية (RTL) والإنجليزية (LTR) من الزر أعلى الصفحة؛ كل شيء يتبدل بما فيه صابونة AI.
6. اضغط كرة صابونة AI الحمراء (عيونها تتبع مؤشرك/لمسك) واسألها عن المختبرات ومواعيدها وحالتها — تجيب محلياً من البيانات الحية — أو أي سؤال عام عبر خدمة صابونة، دون أي مفتاح منك.

## How to use — English

1. Open the preview link; the dashboard at the top shows numbers computed from the ten labs' data (total, live, scheduled, completion %, shown after filtering) and a live countdown to the next lab (Baghdad time).
2. Search by lab name, field or repository, filter by field and status, and sort by schedule order, time or name — dashboard, charts and cards update instantly.
3. Tap any lab card for its learning goals, planned experiments, core equations, model limits, planned time and repository.
4. Export the currently shown labs' status as CSV or JSON, or copy the full 10-lab text summary.
5. Switch between Arabic (RTL) and English (LTR) from the top button; everything switches, including Sabouna AI.
6. Tap the red Sabouna AI ball (its eyes follow your pointer/touch) and ask about the labs, their times and status — answered locally from live data — or any general question via the Sabouna service, with no key from you.

## المختبرات وحالتها الصادقة / Labs & honest status

كل المختبرات العشرة **مجدولة** عند إطلاق هذه المنصة (Phase 1، ‏2026-12-23 14:00 بغداد) — لا يُقدَّم أي رابط كمنشور قبل نشره فعلياً، وتُحدَّث الحالة هنا عند نشر كل مختبر.

All ten labs are **scheduled** at this platform's launch (Phase 1, 2026-12-23 14:00 Baghdad) — no link is presented as published before it truly is; status updates here as each lab is published.

| Code | Lab | Planned (Baghdad) | Repository | Status |
|---|---|---|---|---|
| LAB 02 | GNSS Precision Research Lab | 2026-12-23 16:00 | `lab-gnss-precision` | Scheduled |
| LAB 01 | UAV Flight Dynamics Simulator | 2026-12-23 18:00 | `lab-uav-flight-dynamics` | Scheduled |
| LAB 03 | Cyber Range University (defensive) | 2026-12-23 20:00 | `lab-cyber-range` | Scheduled |
| LAB 04 | AI Neural Network Visual Lab | 2026-12-23 22:00 | `lab-ai-neural-network` | Scheduled |
| LAB 05 | Computer Architecture Simulator | 2026-12-24 00:00 | `lab-computer-architecture` | Scheduled |
| LAB 06 | Robotics Engineering Lab | 2026-12-24 06:00 | `lab-robotics` | Scheduled |
| LAB 07 | Digital Signal Processing Lab | 2026-12-24 08:00 | `lab-dsp` | Scheduled |
| LAB 08 | Electronics Circuit Simulator | 2026-12-24 10:00 | `lab-electronics-circuit` | Scheduled |
| LAB 09 | Computer Vision Research Lab | 2026-12-24 12:00 | `lab-computer-vision` | Scheduled |
| LAB 10 | Aerospace Aerodynamics Research Lab (simplified model, not CFD) | 2026-12-24 14:00 | `lab-aerodynamics` | Scheduled |

الدمج والتوثيق النهائي: 2026-12-24 16:00 بغداد. / Final integration & documentation: 2026-12-24 16:00 Baghdad.

## الصدق العلمي / Scientific honesty

لا بيانات وهمية ولا أرقام زينة: كل مؤشر محسوب من بيانات المختبرات داخل الصفحة. أي بيانات اصطناعية أو نموذج مبسّط داخل مختبر يُوسم صراحة مع حدوده (المحاكاة ليست قياسات حقيقية، الديناميكا الهوائية ليست CFD، الميدان السيبراني دفاعي تعليمي معزول فقط).

No fake data and no decorative numbers: every indicator is computed from the labs' data in the page. Any synthetic data or simplified model inside a lab is explicitly labelled with its limits (simulation is not real measurement, aerodynamics is not CFD, the cyber range is defensive, educational and isolated only).

## الاعتماد والتواصل / Credit & contact

- **المبرمج مرتضى / Programmer Mortada** — Developer: MURTAZA
- Instagram: [@hd34](https://instagram.com/hd34)
- Phone: [+17633422732](tel:+17633422732) · [+447576061496](tel:+447576061496)
