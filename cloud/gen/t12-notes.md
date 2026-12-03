# T12 — заметки для монтажа (03.12.2026)

Озвучка: public/audio/t12-voiceover.mp3 (9:14, 553,97 с), слова — src/videos/t12-pizza-words.json (1 470 слов).
Расшифровка сверена: расхождения только в записи цифр; Whisper не услышал "the" в "when the company brought" (часть 6) — по тексту сценария верно.
Кредиты ElevenLabs: 8 527 (Haven Sands, eleven_v4, flow 455Y5mW4OKg6EQqWAoYJ). Остаток ~91,7 тыс.

## Сток — cloud/broll/t12.json → public/broll/t12 (лист public/research/t12-sheet.jpg)
01–51 Pexels, 52–77 Wikimedia (авторы в credit), 78–83 живые кадры (local, нарезаны из D:\проекты ютуба\live-clips).
ВНИМАНИЕ: fetch.py не знает поле "local" — перед повторным запуском «Fetch stock» по t12.json убрать 78–83 или сделать отдельный конфиг.
Осторожно: 18 empty-tables — розово-зелёный интерьер (не похоже на США), 36 pizza-counter — вывеска «Pappa Pizza», 31 soda-pour тёмный,
15 водитель в футболке DELIVERY (без бренда — ок). 59 — бывший Pizza Hut, ныне церковь (внутри зал церкви) — для «used to be a Pizza Hut».
63 FirstPizzaHut (Уичито, музей WSU), 62 Pizza Hut Classic Kilmarnock VA, 74 интерьер Westampton NJ 2023, 72/73 стаффд-краст и коробка (Famartin).

## Живые кадры (ТВ — 4 вставки, реклама — 2; после загрузки проверить Content ID)
78 CBS News (J9WIS9brrsM 0:04–0:09.5) — аэросъёмка «Pizza Hut Classic», красная крыша → PART 6 «turning them back»
79 CBS News (0:28–0:33.5) — зал с клетчатыми скатертями → PART 6 «Red roof. Checkered tablecloths.»
80 Fox News America Reports (5Agnfxa6ILg 0:35–0:41.5) — Тим Спаркс в эфире, плашка «TIM SPARKS | DALAND CORPORATION PRESIDENT» → «Tim Sparks runs ninety-four Pizza Huts»
81 USA TODAY (QR7Iskha59Y 0:12–0:16.5) — табличка CLOSED → PART 4 закрытия
82 реклама Pizza Hut 1980 (JOWm5hdHUro 0:03–0:08.5) — пан-пицца на клетчатом столе → PART 2 «The pan pizza showed up in 1980»
83 реклама BOOK IT! 1990 (JIIkXtuqdTQ 0:18–0:23.5) — логотип BOOK IT! → PART 2 «the Book It button»
Ещё в CBS (не нарезано): 0:08–0:14 салат-бар, 0:16–0:19 красный стакан, 1:08–1:12 стол Pac-Man, 1:32 лампа «Pizza Hut» — это 2026 год, не архив.

## Улики — cloud/broll/t12ev.json → public/evidence/t12 (лист public/research/t12ev-evidence-sheet.jpg)
Готовы (фразы найдены): b25-turner (цитата Тёрнера + «ninth»), rb-asset-top/rb-asset/rb-asset-race (40%/3 000/10%; $5.8B, +75%),
qsr-haunting («clearly need to go away»), hustle-top/hustle-fee, hustle-price (только $15.98), qsr-250/qsr-250-sss, yum-q3 ($1.7B),
cnbc-dominos (только «Pizza Hut» — проверить, что там 2017), wapo-* (Spokesman: 38 из 94, «lost our way», $90–95K + «rich heritage», логотип 2019),
nrn-carney-top/nrn-carney ($600, крупнейшая сеть).
Переснять через встроенный браузер (снимок страницы → public/research/snap → поле "html"):
- foxb-sale, foxb-sale-top, foxb-drivers, foxb-carney — Fox Business отдал серверу белую страницу;
- dallas-npc — не снят (dallasnews просит подтверждения, NPC можно взять из QSR/RB);
- tm-classic — упал (hide-селектор), фразы «cardboard boxes», «five bucks» есть на странице;
- rb-shift — поверх статьи окно «free articles remaining» — добавить в hide;
- wapo-* — всплывашка «Breaking News» и плашка подписки SR внизу — добавить в hide.
Barchart (акции +3,6%) не открывается — показываем графикой со ссылкой «Bloomberg via Spokesman-Review».

## Визуальная идея (предложение)
Устройство выпуска — «гест-чек» официантки (бланк заказа 1997): что покупали $13.49 (стол, официантка, refills, 2 часа аркады) →
в PART 3 тот же бланк 2025: коробка $15.98 + delivery fee ~$5 + tip ≈ $21, строки зала зачёркнуты. Отличие от T06 (растущий чек) и T10 (зал сверху).
Сквозной образ — пустая красная кабинка: в начале свет гаснет, в финале зажигается.
