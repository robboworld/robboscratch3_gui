import {
    findProjectPathInArgv,
    isScratchProjectPath,
    normalizeNwPath,
    parseProjectPathFromCmdline
} from '../../../src/lib/nw-open-project-utils.js';

describe('normalizeNwPath', () => {
    test('macOS: NW.js passes an opened file as a file:// URL — the POSIX path keeps its leading slash', () => {
        expect(normalizeNwPath('file:///Users/rs/%D0%A2%D0%B5%D1%81%D1%82%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82.sb3'))
            .toBe('/Users/rs/Тест проект.sb3');
        expect(normalizeNwPath('file://localhost/home/u/a.sb3')).toBe('/home/u/a.sb3');
    });

    test('Windows file:// URL becomes a drive path', () => {
        expect(normalizeNwPath('file:///C:/Users/rs/My%20Project.sb3')).toBe('C:\\Users\\rs\\My Project.sb3');
    });

    test('plain and quoted paths', () => {
        expect(normalizeNwPath('/home/u/b c.sb3')).toBe('/home/u/b c.sb3');
        expect(normalizeNwPath('"C:/x/y.sb3"')).toBe('C:\\x\\y.sb3');
        expect(normalizeNwPath('')).toBe(null);
    });
});

describe('project path in argv / App "open"', () => {
    test('macOS argv with a file URL', () => {
        const url = 'file:///private/tmp/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82.sb3';
        expect(isScratchProjectPath(url)).toBe(true);
        expect(findProjectPathInArgv(['--remote-debugging-port=9333', url])).toBe('/private/tmp/Проект.sb3');
    });

    test('command line with an unquoted path with spaces', () => {
        expect(parseProjectPathFromCmdline('nw --flag /home/u/My Projects/robot.sb3')).toBe('/home/u/My Projects/robot.sb3');
    });
});
