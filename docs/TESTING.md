# Testing / الاختبار — MURTAZA ENGINEERING & TECHNOLOGY LABS

**المطور مرتضى / Developer Mortada**

## English
Every lab (and this platform) was tested before publishing by **20 AI test
agents** with different angles (functions and calculations, dashboard
indicators, Sabouna AI local answers and eye tracking, no API-key field,
animation and icons, design, edge cases and bad input, both languages and
directions, phone viewport, performance, usage instructions, contact
footer), followed by fixes, re-checks by additional agents, and a final
self-check. Real errors found by the agents were fixed and re-verified;
counts are recorded per lab in the project's LOG.

Automated validation in this repo:
```bash
node tests/validate-labs.mjs          # offline structural checks
node tests/validate-labs.mjs --live   # + fetch every live lab URL
```
It verifies: exactly ten labs, all `live` with real HTTPS preview URLs,
credit and contact present, no API-key field, Sabouna endpoint wiring,
required docs/licence/citation files present, and (with `--live`) that every
preview URL serves HTTP 200 with the lab's name.

## عربي
كل مختبر (وهذه المنصة) اختُبر قبل النشر بـ**20 وكيل اختبار ذكاء اصطناعي**
بزوايا مختلفة (الوظائف والحسابات، مؤشرات اللوحة، إجابات صابونة AI المحلية
وحركة عيونها، غياب حقل مفتاح API، الأنيميشن والأيقونات، التصميم، الحالات
الحدّية والإدخال الخاطئ، اللغتان والاتجاهان، عرض الهاتف، الأداء، طريقة
الاستخدام، تذييل التواصل)، ثم إصلاحات وإعادة فحص بوكلاء إضافيين وفحص أخير
ذاتي. الأخطاء الحقيقية التي وجدها الوكلاء أُصلحت وأُعيد التحقق منها،
وأعدادها مسجلة لكل مختبر في سجل المشروع.

التحقق الآلي في هذا المستودع:
```bash
node tests/validate-labs.mjs          # فحوص بنيوية دون اتصال
node tests/validate-labs.mjs --live   # + جلب كل روابط المختبرات الحية
```
يتحقق من: عشرة مختبرات بالضبط، كلها حية بروابط HTTPS حقيقية، الاعتماد
والتواصل حاضرين، لا حقل مفتاح API، ربط نقطة صابونة، ملفات التوثيق
والترخيص والاستشهاد موجودة، ومع `--live` أن كل رابط معاينة يخدم HTTP 200
وباسم مختبره.

## Contact / التواصل
- Instagram: [@hd34](https://instagram.com/hd34)
- Phone: [+17633422732](tel:+17633422732) · [+447576061496](tel:+447576061496)
- Platform: https://murtaza-omr.github.io/murtaza-engineering-labs/
