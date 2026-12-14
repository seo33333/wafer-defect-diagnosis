import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, BarChart3, CheckCircle2, ChevronRight, CircleAlert, Cpu, FileImage, History, LayoutDashboard, Upload, XCircle } from 'lucide-react';
import './styles.css';

const patterns = [
  ['None', 84.7, '정상 또는 명확한 패턴 없음'],
  ['Edge-Ring', 5.6, '웨이퍼 외곽 균일도 점검'],
  ['Edge-Loc', 3.0, '국부적인 edge 공정 점검'],
  ['Center', 2.5, '중심부 공정 조건 점검'],
  ['Loc', 2.1, '국부 결함 및 nozzle 점검'],
  ['Scratch', 0.7, '이송·핸들링 로그 점검'],
];

const historyRows = [
  ['WM-20261214-001', 'Edge-Ring', '96.4%', 'NG', '방금 전'],
  ['WM-20261214-002', 'None', '91.8%', 'OK', '12분 전'],
  ['WM-20261214-003', 'Scratch', '88.1%', 'NG', '34분 전'],
];

function WaferPreview() {
  return <div className="wafer-preview" aria-label="wafer map preview"><div className="wafer-grid" />{Array.from({ length: 36 }, (_, i) => <span key={i} className={`die die-${i}`} />)}</div>;
}

function AnalysisPage() {
  const [uploaded, setUploaded] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  return <>
    <div className="page-head"><div><p className="eyebrow">LIVE INSPECTION</p><h1>웨이퍼 불량 진단</h1><p className="muted">Wafer map을 업로드하면 AI가 불량 패턴과 점검 우선순위를 분석합니다.</p></div><span className="model-badge"><Cpu size={15}/> CNN v0.1.0</span></div>
    <div className="analysis-grid">
      <section className="card upload-card">
        <div className="card-title"><div><p className="eyebrow">STEP 01</p><h2>Wafer map 입력</h2></div><FileImage size={22} className="icon-muted"/></div>
        <button className={`dropzone ${uploaded ? 'uploaded' : ''}`} onClick={() => setUploaded(true)}>
          {uploaded ? <><CheckCircle2 size={30}/><strong>wafer_map_001.png</strong><span>파일이 준비되었습니다</span></> : <><Upload size={30}/><strong>Wafer map을 업로드하세요</strong><span>PNG, JPG 파일 · 최대 10MB</span></>}
        </button>
        <button className="primary full" disabled={!uploaded} onClick={() => setAnalyzed(true)}>{analyzed ? '분석 완료' : 'AI 분석 시작'}<ChevronRight size={17}/></button>
      </section>
      <section className="card result-card">
        <div className="card-title"><div><p className="eyebrow">STEP 02</p><h2>진단 결과</h2></div>{analyzed ? <span className="status ng">NG DETECTED</span> : <span className="status waiting">WAITING</span>}</div>
        {analyzed ? <><div className="result-main"><div><span className="label">예측 불량 패턴</span><strong>Edge-Ring</strong><span className="confidence">신뢰도 96.4%</span></div><XCircle size={50} className="danger"/></div><div className="mini-metrics"><div><span>NG 확률</span><b>96.4%</b></div><div><span>모델 판단</span><b>High confidence</b></div><div><span>모델 버전</span><b>CNN v0.1.0</b></div></div></> : <div className="empty-result"><Activity size={38}/><strong>분석 결과가 여기에 표시됩니다</strong><span>Wafer map을 업로드하고 분석을 시작하세요.</span></div>}
      </section>
    </div>
    <section className="card evidence-card"><div className="card-title"><div><p className="eyebrow">MODEL EVIDENCE</p><h2>판단 근거 시각화</h2></div><span className="muted small">Grad-CAM</span></div><div className="evidence-grid"><div><span className="image-label">ORIGINAL WAFER MAP</span><WaferPreview/></div><div><span className="image-label">ATTENTION HEATMAP</span><div className="heatmap"><WaferPreview/><div className="heat-glow"/></div></div><div className="recommendation"><div className="recommendation-title"><CircleAlert size={18}/> 공정 점검 추천</div><h3>Wafer edge 균일도 확인</h3><p>Edge-Ring 패턴은 웨이퍼 외곽 영역의 공정 조건 이상 가능성을 나타낼 수 있습니다.</p><ul><li>Chamber pressure</li><li>Gas flow</li><li>Temperature uniformity</li><li>최근 PM 이력</li></ul><span className="disclaimer">※ WM-811K 기반의 점검 우선순위 추천이며 인과관계를 확정하지 않습니다.</span></div></div></section>
  </>;
}

function Dashboard({ page }) {
  if (page === 'history') return <><div className="page-head"><div><p className="eyebrow">TRACEABILITY</p><h1>분석 이력</h1><p className="muted">최근 wafer 분석 결과와 모델 판단을 확인합니다.</p></div></div><section className="card table-card"><table><thead><tr><th>Wafer ID</th><th>예측 패턴</th><th>신뢰도</th><th>판정</th><th>분석 시간</th></tr></thead><tbody>{historyRows.map((r) => <tr key={r[0]}><td className="strong">{r[0]}</td><td><span className={`pattern ${r[1] === 'None' ? 'normal' : ''}`}>{r[1]}</span></td><td>{r[2]}</td><td className={r[3] === 'NG' ? 'danger-text' : 'success-text'}>{r[3]}</td><td className="muted">{r[4]}</td></tr>)}</tbody></table></section></>;
  if (page === 'metrics') return <><div className="page-head"><div><p className="eyebrow">MODEL QUALITY</p><h1>모델 성능</h1><p className="muted">현재 배포된 CNN 모델의 평가 지표입니다.</p></div></div><div className="metric-grid">{[['Macro-F1','0.842','희귀 클래스 균형 성능'],['NG Recall','0.964','불량 누락 방지 성능'],['Inference','118 ms','단일 이미지 평균 추론']].map(x => <div className="card metric-card" key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong><small>{x[2]}</small></div>)}</div><section className="card chart-card"><div className="card-title"><h2>패턴별 분류 Recall</h2><BarChart3 size={21} className="icon-muted"/></div>{patterns.slice(1, 6).map((p) => <div className="bar-row" key={p[0]}><span>{p[0]}</span><div className="bar"><i style={{width: `${Math.min(p[1] * 14 + 25, 98)}%`}} /></div><b>{(0.72 + p[1] / 100).toFixed(2)}</b></div>)}</section></>;
  return <><div className="page-head"><div><p className="eyebrow">OVERVIEW</p><h1>공정 이상 모니터링</h1><p className="muted">웨이퍼 불량 패턴 현황과 진단 시스템 상태를 확인합니다.</p></div><span className="live-badge"><i/> SYSTEM ONLINE</span></div><div className="metric-grid">{[['오늘 분석','128','전일 대비 +12.4%'],['NG wafer','17','전체의 13.3%'],['평균 신뢰도','91.8%','지난 7일 기준']].map(x => <div className="card metric-card" key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong><small>{x[2]}</small></div>)}</div><section className="card distribution"><div className="card-title"><div><p className="eyebrow">DEFECT DISTRIBUTION</p><h2>불량 패턴 분포</h2></div><span className="muted small">최근 7일</span></div>{patterns.map(p => <div className="distribution-row" key={p[0]}><span>{p[0]}</span><div className="bar"><i style={{width: `${p[1]}%`}} /></div><b>{p[1]}%</b><small>{p[2]}</small></div>)}</section></>;
}

function App() { const [page, setPage] = useState('analysis'); const menu = [['analysis', LayoutDashboard, '진단 분석'], ['overview', BarChart3, '공정 대시보드'], ['history', History, '분석 이력'], ['metrics', Activity, '모델 성능']]; return <div className="app"><aside><div className="brand"><div className="brand-mark">W</div><div><strong>WaferGuard</strong><span>AI INSPECTION</span></div></div><nav>{menu.map(([key, Icon, label]) => <button className={page === key ? 'active' : ''} onClick={() => setPage(key)} key={key}><Icon size={18}/>{label}</button>)}</nav><div className="sidebar-footer"><div className="system-dot"><i/>API 연결 대기 중</div><span>WM-811K PROJECT</span></div></aside><main><header><span>SEMICONDUCTOR QUALITY PLATFORM</span><div className="user-chip"><span className="avatar">S</span>SEJIN KIM</div></header><div className="content">{page === 'analysis' ? <AnalysisPage/> : <Dashboard page={page}/>}</div></main></div> }

createRoot(document.getElementById('root')).render(<App />);
