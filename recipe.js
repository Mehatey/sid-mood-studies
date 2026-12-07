export function bakeStudy(html, state) {
    let code = html;
    if (typeof state.value === 'number' && Number.isFinite(state.value)) {
        const value = Math.round(Math.max(0, Math.min(100, state.value)));
        code = code.replace(/(<input[^>]*value=")\d+("[^>]*>)/, (_, a, b) => a + value + b);
    }
    if (typeof state.x === 'number' && typeof state.y === 'number' && Number.isFinite(state.x) && Number.isFinite(state.y)) {
        const x = Math.max(0, Math.min(1, state.x)), y = Math.max(0, Math.min(1, state.y));
        code = code.replace('<canvas ', '<canvas data-x="' + x + '" data-y="' + y + '" ');
    }
    return code;
}
