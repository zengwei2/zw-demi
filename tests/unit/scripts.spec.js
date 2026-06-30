const fs = require('fs');
const path = require('path');

describe('scripts/index.js (postinstall)', () => {
  const scriptPath = path.resolve(__dirname, '../../src/scripts/index.js');

  it('script file exists', () => {
    expect(fs.existsSync(scriptPath)).toBe(true);
  });

  it('script references the lib directory', () => {
    const content = fs.readFileSync(scriptPath, 'utf-8');
    expect(content).toContain("'lib'");
    expect(content).toContain("'index.js'");
  });

  it('script writes "hello world" content', () => {
    const content = fs.readFileSync(scriptPath, 'utf-8');
    expect(content).toContain('"hello world"');
  });

  it('script uses fs.writeFileSync', () => {
    const content = fs.readFileSync(scriptPath, 'utf-8');
    expect(content).toContain('fs.writeFileSync');
  });

  it('script imports fs module', () => {
    const content = fs.readFileSync(scriptPath, 'utf-8');
    expect(content).toContain("require('fs')");
  });

  it('script resolves path relative to __dirname', () => {
    const content = fs.readFileSync(scriptPath, 'utf-8');
    expect(content).toContain('__dirname');
  });

  it('lib/index.js contains expected content', () => {
    const libPath = path.resolve(__dirname, '../../src/lib/index.js');
    const content = fs.readFileSync(libPath, 'utf-8');
    expect(content.trim()).toBe('"hello world"');
  });
});
