import {buildLabel, buildReportLine} from '../../../src/lib/build-id.js';

describe('build id', () => {
    test('desktop: date and commit, -dirty for uncommitted changes', () => {
        expect(buildLabel({date: '2026-12-04', commit: '970283b', dirty: false})).toBe('2026-12-04 · 970283b');
        expect(buildLabel({date: '2026-12-04', commit: '970283b', dirty: true})).toBe('2026-12-04 · 970283b-dirty');
    });

    test('web: the date only; unknown build: nothing', () => {
        expect(buildLabel({date: '2026-12-04'})).toBe('2026-12-04');
        expect(buildLabel(null)).toBe('');
        expect(buildReportLine(null)).toBe('-');
        expect(buildReportLine({date: '2026-12-04'})).toBe('2026-12-04');
    });
});
