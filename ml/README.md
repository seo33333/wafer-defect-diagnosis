# WM-811K 데이터 탐색 및 전처리

이 디렉터리는 WM-811K wafer map 데이터의 구조 확인, 클래스 분포 분석, 중복 검사, 입력 전처리를 담당합니다.

## 데이터 배치

원본 파일은 저장소에 커밋하지 않고 로컬에 다음과 같이 배치합니다.

```text
data/
└─ LSWMD.pkl
```

## 실행

```bash
pip install -r requirements.txt
python src/explore_wm811k.py --input ../../data/LSWMD.pkl --output reports
```

## 분석 결과

스크립트는 다음 결과를 생성합니다.

- 전체 wafer map 개수
- 라벨이 있는 데이터 개수
- 클래스별 샘플 수와 비율
- wafer map 원본 크기 분포
- 중복 map 개수
- JSON 형식의 분석 요약

## 전처리 원칙

- wafer 외부 영역은 0으로 유지한다.
- pass die와 fail die를 분리한 3-channel 입력을 기본값으로 사용한다.
- die 상태가 연속값으로 변형되지 않도록 nearest-neighbor resize를 사용한다.
- train/validation/test split은 고정 seed로 재현한다.
- 가능하면 동일 lot이 서로 다른 split에 섞이지 않도록 lot 단위 검증을 추가한다.
