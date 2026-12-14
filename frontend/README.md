# WaferGuard Frontend

WM-811K 기반 웨이퍼 불량 진단 시스템의 React UI 프로토타입입니다.

## 실행

```bash
npm install
npm run dev
```

현재는 실제 FastAPI 연결 전 단계로, 더미 데이터를 사용합니다.

## 화면

- 진단 분석: wafer map 업로드, OK/NG 결과, Grad-CAM 목업
- 공정 대시보드: 분석량과 불량 패턴 분포
- 분석 이력: 과거 wafer 분석 결과
- 모델 성능: Macro-F1, Recall, 추론 시간
