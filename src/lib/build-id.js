/**
 * Which build this is: the bundle gets process.env.ROBBO_BUILD_INFO at webpack time (platforms/build-id.js) —
 * {date, builtAt, commit, dirty, repos}. The product version changes only when a build is released or handed
 * out; between those builds the build id tells them apart.
 */

let info = null;
try {
    info = process.env.ROBBO_BUILD_INFO || null;
} catch (e) {
    info = null;
}

export const BUILD_INFO = info && typeof info === 'object' ? info : null;

/**
 * @param {?object} build build info
 * @returns {string} «2026-12-04 · 970283b»; «-dirty» after the commit: built with uncommitted changes;
 *   web builds carry the date only; '' when unknown
 */
export const buildLabel = (build = BUILD_INFO) => {
    if (!build) return '';
    const commit = build.commit ? `${build.commit}${build.dirty ? '-dirty' : ''}` : '';
    return [build.date, commit].filter(Boolean).join(' · ');
};

/**
 * @param {?object} build build info
 * @returns {string} every repository with its commit, for the support report; '' when unknown
 */
export const buildReposLine = (build = BUILD_INFO) => {
    if (!build || !build.repos) return '';
    return Object.keys(build.repos)
        .map(name => `${name} ${build.repos[name]}`)
        .join(', ');
};

/**
 * @param {?object} build build info
 * @returns {string} support report line: label and every repository, «-» when unknown
 */
export const buildReportLine = build => {
    const label = buildLabel(build || null);
    if (!label) return '-';
    const repos = buildReposLine(build);
    return repos ? `${label} (${repos})` : label;
};
