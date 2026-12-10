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
