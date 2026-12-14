# AI 기반 웨이퍼 불량 진단 및 공정 이상 분석 시스템

## 1. 프로젝트 개요

### 프로젝트 목표

WM-811K wafer map 데이터를 활용하여 웨이퍼 불량 패턴을 CNN으로 분류하고, 예측 결과와 Grad-CAM 시각화, 공정 점검 우선순위 추천 기능을 제공하는 웹 기반 분석 시스템을 구축한다.

### 프로젝트 한계와 분석 범위

WM-811K에는 실제 장비 센서값이나 recipe parameter가 포함되어 있지 않다. 따라서 시스템은 장비 고장 원인을 확정하는 것이 아니라, wafer defect pattern을 근거로 의심 공정과 추가 확인이 필요한 장비 데이터를 추천한다.

### 핵심 사용자 시나리오

1. 사용자가 wafer map을 업로드한다.
2. 시스템이 OK/NG와 defect pattern을 예측한다.
3. 예측 확률과 Grad-CAM heatmap을 보여준다.
4. 패턴에 따른 의심 공정과 점검 우선순위를 제시한다.
5. 분석 결과를 저장하고 과거 결과 및 통계를 조회한다.

---

## 2. 권장 기술 스택

### Machine Learning

- Python
- PyTorch 또는 TensorFlow
- CNN baseline
- ResNet 계열 비교 모델
- Weighted Cross Entropy 또는 Focal Loss
- Grad-CAM
- scikit-learn

### Backend

- FastAPI
- Pydantic
- SQLAlchemy
- PostgreSQL 또는 초기 개발용 SQLite
- Uvicorn

### Frontend

- React
- TypeScript
- Vite
- React Router
- Axios
- Recharts 또는 ECharts
- Tailwind CSS 또는 Material UI

### 개발 및 배포

- GitHub
- GitHub Issues / Projects
- Docker / Docker Compose
- GitHub Actions
- pytest
- ESLint / Prettier

---

## 3. 전체 개발 로드맵

## Phase 0. 프로젝트 정의 및 저장소 초기화

### 목표

프로젝트 범위와 저장소 구조를 확정한다.

### 작업

- GitHub repository 생성
- README 초안 작성
- 프로젝트 라이선스와 `.gitignore` 설정
- Python, Node.js 버전 결정
- 폴더 구조 생성
- 이슈 템플릿과 Pull Request 템플릿 작성
- 개발 규칙 문서화

### 권장 저장소 구조

```text
wafer-defect-diagnosis/
├─ backend/
│  ├─ app/
│  │  ├─ main.py
│  │  ├─ api/
│  │  ├─ schemas/
│  │  ├─ services/
│  │  ├─ models/
│  │  └─ core/
│  ├─ tests/
│  └─ requirements.txt
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ pages/
│  │  ├─ services/
│  │  └─ types/
│  └─ package.json
├─ ml/
│  ├─ notebooks/
│  ├─ src/
│  ├─ configs/
│  └─ reports/
├─ data/
│  └─ .gitkeep
├─ docs/
├─ docker-compose.yml
└─ README.md
```

### 완료 기준

- 저장소에서 backend, frontend, ml을 각각 실행할 수 있다.
- 데이터와 모델 파일이 Git에 직접 올라가지 않도록 설정되어 있다.
- README에 실행 방법과 프로젝트 목표가 작성되어 있다.

---

## Phase 1. React UI 설계 및 목업 구현

### 목표

AI 모델과 API가 완성되기 전에 사용자가 보게 될 화면과 분석 흐름을 먼저 확인한다.

### 작업

- 분석 화면 와이어프레임 작성
- React 프로젝트 초기화
- 공통 레이아웃과 네비게이션 구현
- wafer map 업로드 화면 구현
- 분석 결과 더미 데이터 연결
- OK/NG 카드와 defect pattern 표시
- confidence와 Top-K 예측 결과 표시
- 원본 wafer map과 Grad-CAM 영역 비교 UI 구현
- 공정 점검 추천 카드 구현
- 분석 이력 및 통계 대시보드 더미 화면 구현
- 로딩, 오류, 빈 상태 화면 구현

### 화면 구성

#### 분석 화면

- wafer map 업로드
- 분석 시작 버튼
- OK/NG 결과
- defect pattern
- confidence
- 원본 이미지와 Grad-CAM 비교
- 추천 점검 항목

#### 분석 이력 화면

- 분석 일시
- wafer ID
- 예측 패턴
- confidence
- NG 여부
- 상세 결과 이동

#### 통계 대시보드

- 클래스별 발생 비율
- 일자별 NG 추세
- 불량 유형별 분포
- 낮은 confidence 결과 수

#### 모델 성능 화면

- Macro-F1
- 클래스별 Recall
- confusion matrix
- 최근 모델 버전

### 완료 기준

- GitHub에서 실행 가능한 React UI가 완성되어 있다.
- 실제 API 없이도 더미 데이터로 주요 화면을 확인할 수 있다.
- 분석 결과 화면의 정보 구조가 확정되어 있다.
- API 응답을 연결할 수 있는 컴포넌트 구조가 마련되어 있다.

---

## Phase 2. WM-811K 데이터 탐색 및 전처리

### 목표

데이터 구조와 클래스 불균형을 이해하고 재현 가능한 전처리 파이프라인을 만든다.

### 작업

- 원본 데이터 구조 확인
- wafer map 크기 분포 분석
- 클래스별 샘플 수 시각화
- 중복 wafer map 검사
- 동일 lot 데이터 분포 확인
- train/validation/test 분할 전략 수립
- wafer map 크기 통일
- pass, fail, wafer 외부 영역을 구분한 입력 채널 설계

### 권장 실험

- 단일 grayscale 입력
- 3-channel 입력: outside / pass / fail
- 36×36, 64×64 입력 크기 비교
- stratified split과 lot 단위 split 비교

### 완료 기준

- 전처리 결과를 재현할 수 있는 스크립트가 있다.
- 클래스 분포와 데이터 누수 가능성이 문서화되어 있다.
- 학습·검증·테스트 데이터가 고정된 seed로 재생성된다.

---

## Phase 3. CNN 불량 패턴 분류 모델 구축

### 목표

wafer map의 defect pattern을 분류하는 baseline 모델을 만든다.

### 작업

- baseline CNN 구현
- 9개 클래스 분류 학습
- 학습 곡선 저장
- confusion matrix 생성
- Accuracy, Macro-F1, Weighted-F1 계산
- 클래스별 Precision, Recall 계산
- 모델 가중치와 설정값 저장

### 불균형 대응 실험

- 일반 Cross Entropy
- class-weighted Cross Entropy
- Focal Loss
- oversampling
- 회전·반전 augmentation

### 완료 기준

- baseline과 개선 모델의 성능 비교표가 있다.
- Accuracy만이 아니라 Macro-F1과 희귀 클래스 Recall을 보고한다.
- 실험 조건과 결과가 README 또는 실험 보고서에 정리되어 있다.

---

## Phase 4. 설명 가능한 AI와 공정 점검 규칙 구축

### 목표

모델의 판단 근거를 시각화하고 defect pattern을 공정 점검 항목과 연결한다.

### 작업

- Grad-CAM 구현
- 올바른 예측과 오분류 사례 시각화
- 클래스별 대표 wafer map 선정
- confidence threshold 설정
- defect pattern별 공정 점검 규칙 작성

### 예시 규칙

| 예측 패턴 | 의심 공정/현상 | 추가 확인 항목 |
|---|---|---|
| Edge-Ring | wafer edge 균일도 문제 | chamber pressure, gas flow, temperature uniformity |
| Scratch | 이송·핸들링 문제 | robot position, transfer time, alarm log |
| Center | 중심부 공정 불균일 | CMP pressure, coating condition, rotation speed |
| Random | 산발적 오염 또는 장비 상태 | particle count, PM 이력, chamber 상태 |
| Loc | 국부적 공정 이상 | nozzle, zone별 조건, recipe parameter |

### 주의사항

위 매핑은 WM-811K만으로 검증된 인과관계가 아니다. UI에서는 “의심 원인” 또는 “추가 점검 추천”으로 표시한다.

### 완료 기준

- 모든 예측 결과에 heatmap을 생성할 수 있다.
- 낮은 confidence 결과를 별도로 표시한다.
- 공정 추천 규칙과 그 한계가 문서화되어 있다.

---

## Phase 5. FastAPI 추론 서버 구축

### 목표

학습된 모델을 웹에서 사용할 수 있도록 API 서버로 제공한다.

### 주요 API

```text
GET  /health
POST /api/v1/wafer/analyze
GET  /api/v1/wafer/{analysis_id}
GET  /api/v1/wafer/history
GET  /api/v1/statistics/defects
GET  /api/v1/model/metrics
```

### 분석 응답 예시

```json
{
  "analysis_id": 1,
  "prediction": "Edge-Ring",
  "is_ng": true,
  "confidence": 0.964,
  "top_predictions": [
    {"label": "Edge-Ring", "probability": 0.964},
    {"label": "Edge-Loc", "probability": 0.021}
  ],
  "gradcam_url": "/static/gradcam/1.png",
  "recommended_checks": [
    "Chamber pressure",
    "Gas flow",
    "Temperature uniformity",
    "Recent PM history"
  ]
}
```

### 작업

- 모델 로딩 서비스 구현
- 이미지 업로드 검증
- 전처리 및 추론 서비스 구현
- Grad-CAM 파일 저장
- 분석 결과 DB 저장
- 예외 처리와 로깅
- Swagger 문서 확인
- API 단위 테스트 작성

### 완료 기준

- `POST /api/v1/wafer/analyze`가 실제 결과를 반환한다.
- 잘못된 파일 형식과 손상된 이미지에 오류 응답을 반환한다.
- API가 Docker 환경에서도 실행된다.

---

## Phase 6. 데이터베이스와 분석 이력 관리

### 권장 테이블

#### wafer_analyses

- id
- original_filename
- predicted_class
- is_ng
- confidence
- model_version
- image_path
- gradcam_path
- created_at

#### prediction_scores

- analysis_id
- class_name
- probability

#### model_metrics

- model_version
- accuracy
- macro_f1
- weighted_f1
- class_metrics
- created_at

### 완료 기준

- 분석 결과가 새로고침 이후에도 유지된다.
- 이력 검색과 상세 조회가 가능하다.
- 모델 버전별 결과를 구분할 수 있다.

---

## Phase 7. 테스트, Docker, CI/CD

### 작업

- ML 전처리 테스트
- FastAPI API 테스트
- React 컴포넌트 테스트
- Dockerfile 작성
- Docker Compose 구성
- GitHub Actions에서 lint와 test 실행
- 환경변수 분리
- 모델 파일 저장 위치와 버전 관리 정책 작성

### 권장 GitHub Actions 작업

```text
push / pull_request
  ├─ backend lint
  ├─ backend test
  ├─ frontend lint
  ├─ frontend build
  └─ API smoke test
```

### 완료 기준

- 새 Pull Request에서 자동 검사가 실행된다.
- 로컬에서 `docker compose up`으로 전체 시스템을 실행할 수 있다.
- 비밀키와 로컬 데이터가 GitHub에 노출되지 않는다.

---

## 4. GitHub 작업 방식

### 브랜치 전략

```text
main       : 항상 실행 가능한 안정 버전
develop    : 통합 개발 브랜치
feature/*  : 기능별 작업 브랜치
fix/*      : 버그 수정 브랜치
experiment/* : 모델 실험 브랜치
```

### 커밋 메시지 예시

```text
feat: add wafer map preprocessing pipeline
feat: implement CNN inference service
feat: add Grad-CAM visualization
fix: handle invalid image upload
experiment: compare focal loss and weighted loss
docs: update model evaluation report
test: add wafer analysis API tests
```

### Issue 단위 작업 예시

- `#1 Initialize repository structure`
- `#2 Analyze WM-811K class distribution`
- `#3 Implement baseline CNN`
- `#4 Compare imbalance handling methods`
- `#5 Build FastAPI inference endpoint`
- `#6 Add Grad-CAM visualization`
- `#7 Implement React analysis dashboard`
- `#8 Add Docker Compose`
- `#9 Add GitHub Actions CI`

---

## 5. 최종 포트폴리오 산출물

- GitHub repository
- 프로젝트 README
- 데이터 분석 리포트
- 모델 학습 코드
- 모델 성능 비교표
- Grad-CAM 시각화 결과
- FastAPI Swagger 문서
- React 웹 대시보드
- Docker 실행 환경
- 테스트 코드
- GitHub Actions CI 결과
- 데모 영상 또는 GIF
- 프로젝트 발표 자료

---

## 6. README에 반드시 포함할 내용

1. 프로젝트 배경과 문제 정의
2. 데이터셋 설명
3. 시스템 아키텍처
4. 모델 구조
5. 데이터 전처리 방법
6. 클래스 불균형 대응 방법
7. 평가 지표와 결과
8. Grad-CAM 예시
9. 웹 화면 캡처
10. API 실행 방법
11. Docker 실행 방법
12. 한계와 향후 개선 방향

---

## 7. 향후 확장 아이디어

- 실제 장비 센서 데이터와 wafer map 결합
- lot 단위 시계열 분석
- wafer map 유사도 검색
- semi-supervised learning
- anomaly detection 기반 신규 패턴 탐지
- model monitoring과 drift detection
- 사용자 권한 및 분석 이력 관리
- 실제 장비별 defect pattern 통계

---

## 8. 최종 프로젝트 설명 문장

> WM-811K wafer map 데이터를 기반으로 CNN이 웨이퍼 불량 패턴을 진단하고, Grad-CAM으로 판단 근거를 시각화하며, 패턴별 공정 점검 우선순위를 제공하는 FastAPI·React 기반 웹 분석 시스템을 개발했다. 클래스 불균형 문제를 Macro-F1과 희귀 불량 Recall 중심으로 평가하고, Docker와 GitHub Actions를 통해 재현 가능한 개발·배포 환경을 구성했다.

