// DPI 설정 (기본값: 96 DPI, 일반적인 모니터)
const DEFAULT_DPI = 96;

// 단위 변환 함수들
const unitConverters = {
    px: (value) => value,
    cm: (value, dpi = DEFAULT_DPI) => (value / dpi) * 2.54,
    inch: (value, dpi = DEFAULT_DPI) => value / dpi,
    mm: (value, dpi = DEFAULT_DPI) => (value / dpi) * 25.4,
};

// 소수점 자릿수 포맷팅
function formatNumber(value, unit) {
    if (unit === 'px') {
        return Math.round(value).toLocaleString('ko-KR');
    }
    return value.toFixed(2);
}

// 단위 표시 포맷
function formatUnit(unit) {
    const unitMap = {
        px: 'px',
        cm: 'cm',
        inch: 'inch',
        mm: 'mm',
    };
    return unitMap[unit] || unit;
}

// 스크린 사이즈 업데이트
function updateScreenSize() {
    const unit = document.getElementById('unit').value;
    const widthPx = screen.width;
    const heightPx = screen.height;
    
    // 단위 변환
    const width = unitConverters[unit](widthPx);
    const height = unitConverters[unit](heightPx);
    
    // 화면에 표시
    document.getElementById('width-value').textContent = 
        `${formatNumber(width, unit)} ${formatUnit(unit)}`;
    document.getElementById('height-value').textContent = 
        `${formatNumber(height, unit)} ${formatUnit(unit)}`;
    
    // 해상도 정보 업데이트
    document.getElementById('resolution').textContent = 
        `${widthPx} × ${heightPx} px`;
    
    // 색상 깊이 정보 업데이트
    const colorDepth = screen.colorDepth || window.screen.colorDepth || '알 수 없음';
    document.getElementById('color-depth').textContent = 
        colorDepth !== '알 수 없음' ? `${colorDepth} 비트` : colorDepth;
}

// 초기화
function init() {
    // 초기 사이즈 표시
    updateScreenSize();
    
    // 단위 변경 시 업데이트
    document.getElementById('unit').addEventListener('change', updateScreenSize);
    
    // 화면 크기 변경 감지 (일부 경우에 대비)
    window.addEventListener('resize', () => {
        // screen 객체는 실제 기기 해상도이므로 resize 이벤트로는 변경되지 않지만,
        // 혹시 모를 상황을 대비해 업데이트
        updateScreenSize();
    });
}

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', init);

