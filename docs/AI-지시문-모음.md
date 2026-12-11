# AI 지시문 모음

작업하면서 쓴 지시문들입니다. 나중에 다시 할 때 그대로 복사해 쓰면 됩니다.

---

## 1. 채색 — Gemini (Nano Banana)

Gemini 앱에서 왼쪽 메뉴의 **이미지**로 들어가 사진을 올리고 붙여넣습니다.
`images/` 폴더의 파일을 쓰면 됩니다.

### 기본 틀

```
이 수묵화에 전통 담채처럼 은은하고 투명한 수채 색감을 올려줘.
[대나무 잎]은 [등황과 화청을 섞은 연한 초록색]으로, 연하게 여러 번
겹칠한 것처럼 칠해줘.

가장 진한 먹(농묵) 획은 검은색 그대로 두고, 연한 담묵 부분에만 색이
올라가게 해줘. 마른 붓의 흰 결(비백)은 메우지 말고 그대로 남겨줘.

진한 먹으로 친 잎도 투명한 색이 비치게 칠해줘. 먹색은 그대로 남기고
색만 얹어줘.

한자 글씨, 붉은 낙관, 흰 종이 바탕은 전혀 건드리지 마.
구도를 바꾸거나 다시 그리지 마.
```

### 작품별로 바꿀 색

| 작품 | 색 지시 |
| --- | --- |
| 대나무 | 잎은 등황과 화청을 섞은 연한 초록 |
| 소나무 | 솔잎은 짙은 청록, 줄기와 가지는 대자 흙빛. 개별 솔잎 형태를 뭉개지 마 |
| 연꽃 | 연잎은 연한 초록, 꽃봉오리는 아주 연한 연지 분홍. 물결이나 배경을 넣지 마 |
| 매화 | 꽃잎만 아주 연한 연지 분홍, 등걸은 먹 그대로 |
| 포도 | 알은 아주 연한 보라, 잎은 아주 연한 초록. 가는 덩굴손 선을 끊지 마 |
| 모란 | 꽃잎은 연지 분홍, 잎과 줄기는 연한 초록. 잎에 분홍이 들어가지 않게 구분해줘 |

### 색조가 갈릴 때

```
초록의 색조를 하나로 통일해줘. 밝고 어두운 차이만 남기고,
노란빛 연두와 푸른빛 초록으로 갈리지 않게 해줘.
```

### 주의

- **원본비율 파일**을 올립니다 (여백이 들어간 세로 영상용 파일 말고)
- 한 점당 두세 번 뽑아서 제일 나은 것을 고릅니다
- Gemini가 오른쪽 아래에 작은 별 로고를 넣습니다. 쓸 때는 지워야 합니다

---

## 2. 움직이는 영상 — Dreamina / Kling

영어가 결과가 안정적입니다.

### 기본 틀

```
A traditional Korean ink wash painting on white paper. Gentle breeze makes
only the [bamboo leaves] sway very slightly. The paper, calligraphy, red
seals, and [bamboo stalks] stay perfectly still and unchanged. Static camera,
no zoom, no pan. Subtle, slow, calm motion. Keep the original ink brush
texture and composition exactly as is.
```

### 작품별

**대나무**
```
Gentle breeze makes only the bamboo leaves sway very slightly. The paper,
calligraphy, red seals, and bamboo stalks stay perfectly still and unchanged.
```

**매화**
```
Only the small blossoms and the thinnest twigs tremble very slightly, as if
touched by a faint breeze. The thick gnarled branches, the paper, calligraphy,
and red seals stay perfectly still and unchanged.
```

**소나무**
```
Gentle breeze makes only the pine needle clusters tremble faintly. The trunks,
branches, rock, paper, calligraphy, and red seals stay perfectly still and
unchanged. Keep every individual pine needle sharp and separate, never blurred
into a mass.
```

**연꽃**
```
The broad lotus leaves tilt and nod very slowly, as if resting on still water.
The stems, paper, calligraphy, and red seals stay perfectly still and unchanged.
Do not add water, ripples, reflections, or any background.
```

**포도**
```
Only the thin curling tendrils sway very slightly. The grape clusters, leaves,
vine, paper, calligraphy, and red seals stay perfectly still and unchanged.
Keep the thin tendril lines unbroken and exactly as drawn.
```

**모란**
```
The peony petals open almost imperceptibly, as if breathing. The stems, leaves,
paper, calligraphy, and red seals stay perfectly still and unchanged. Keep the
layered petal shapes exactly as is.
```

### 채색본으로 만들 때 덧붙일 한 줄

```
Keep the watercolor tints exactly as they are, do not change or add any color.
```

### 한국어 도구를 쓸 때

```
대나무 잎 끝만 아주 약한 바람에 살짝 흔들리게 해줘. 줄기, 한자 글씨,
붉은 낙관, 종이 배경은 전혀 움직이지 않게 하고 원본 그대로 유지해줘.
카메라 고정, 줌 없음. 움직임은 아주 미세하게. 안개나 구름을 추가하지 마.
```

---

## 3. 배경 산수화 — Gemini

지금 쓰고 있는 `images/bg.jpg`를 만든 지시문입니다.
작품 일곱 점을 모두 올리고 보냈습니다.

```
올린 그림들은 한 작가가 그린 수묵화입니다. 이 작가의 붓질, 먹 농담,
여백 쓰는 방식을 그대로 살려서 가로로 긴 산수화 배경을 한 장 그려주세요.

안개에 잠긴 먼 산 능선, 그 아래 옅은 운무, 화면 아래쪽에 잔잔한 물가.
중경과 전경은 비워두세요. 나중에 그 자리에 다른 그림을 얹을 겁니다.

먹만 쓰고 색은 넣지 마세요. 한자 글씨나 도장은 넣지 마세요.
배경은 흰 한지 그대로. 가로 16:9 비율.
```

---

## 4. 결과 점검표

AI 결과를 받으면 원본과 비교해 다섯 가지를 봅니다.

1. 한자가 한 획도 달라지지 않았는가
2. 낙관 두 개가 원래 생김새대로인가
3. 마른 붓의 흰 결이 메워지지 않았는가
4. 종이 바탕에 색이나 무늬가 생기지 않았는가
5. 가장 진한 획이 여전히 검은가

두 개 이상 걸리면 다시 만드는 것이 빠릅니다.
같은 지시문으로도 매번 다른 결과가 나옵니다.

---

## 버튼 바탕 그림 — Gemini (Nano Banana)

버튼 글자는 사이트에서 따로 얹습니다. **그림에는 글자를 넣지 않습니다.**
받은 그림은 `images/ui/` 폴더에 아래 파일 이름으로 넣으면 사이트에 붙입니다.
흰 바탕으로 받아도 됩니다(사이트에서 흰색을 투명하게 처리합니다).

### 공통으로 앞에 붙일 말

```
동양 수묵화 느낌의 웹사이트 버튼 바탕 그림을 그려줘.
한지 위에 붓과 먹으로 단번에 그은 듯한 획이어야 해.
획 가장자리는 붓털 자국이 살짝 갈라지고, 끝부분은 먹이 마르면서 흰 결(비백)이 남게 해줘.
배경은 아무것도 없는 순수한 흰색으로, 그림자·종이 질감·테두리·글자·도장은 넣지 마.
가운데에 글자를 얹을 거라 가운데는 고르게 비워 두거나 고른 먹색으로 채워줘.
고해상도, 정면에서 본 평평한 이미지로.
```

### 그림별로 붙일 말

| 파일 이름 | 쓰는 곳 | 붙일 말 |
| --- | --- | --- |
| `btn-main.png` | 천천히 감상하기 (가장 중요한 버튼) | 가로세로 4:1. 진한 먹(농묵)으로 가로로 길게 한 번 그은 굵은 획. 속은 거의 검게 차 있고, 오른쪽 끝은 붓이 빠지며 비백이 갈라지게. 흰 글씨를 얹어도 잘 읽히도록 가운데는 진하고 고르게. |
| `btn-sub.png` | 방명록, 닫기 | 가로세로 3:1. 가는 붓으로 둥근 모서리 직사각형 테두리를 한 바퀴 그린 선. 선 굵기는 조금씩 달라지고 시작과 끝이 살짝 겹치게. 안쪽은 비워 둠. |
| `btn-circle.png` | ← → 넘기기 화살표 | 가로세로 1:1. 붓으로 한 번에 그린 동그라미(원상). 한쪽이 살짝 열려 있고, 선은 진하게 시작해 끝으로 갈수록 마르게. 안쪽은 비워 둠. |
| `btn-seal.png` | 방명록 남기기 | 가로세로 3:1. 붉은 인주(주홍빛 #a52118)로 찍은 낙관 도장 같은 직사각형 면. 가장자리는 도장처럼 고르지 않고 군데군데 인주가 덜 묻은 흰 점. 글자 없이 면만. |

### 버튼 그림이 마음에 안 들 때

| 문제 | 덧붙일 말 |
| --- | --- |
| 너무 디지털 붓 같음 | 실제 한지에 먹으로 그린 것을 스캔한 느낌으로, 번짐과 붓털 결을 더 살려줘 |
| 획이 너무 지저분함 | 획을 더 단정하게, 튀는 먹 방울은 빼줘 |
| 글자가 들어감 | 글자·한자·도장은 절대 넣지 마. 획만 그려줘 |
| 배경이 누렇게 나옴 | 배경은 #FFFFFF 순수한 흰색으로만 |

### 지킬 것

- 글자는 이미지가 아니라 사이트 글자로 남깁니다(크기를 바꿔도 선명하고, 글을 고치기 쉬움).
- 버튼 높이 50px 이상, 글자는 진하게 유지합니다(어르신 가독성).
