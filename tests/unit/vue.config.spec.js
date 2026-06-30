describe('vue.config.js', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    jest.resetModules();
  });

  it('exports a config object in development mode', () => {
    process.env.NODE_ENV = 'development';
    const config = require('../../vue.config.js');
    expect(config).toBeDefined();
    expect(typeof config).toBe('object');
  });

  it('enables transpileDependencies', () => {
    process.env.NODE_ENV = 'development';
    const config = require('../../vue.config.js');
    expect(config.transpileDependencies).toBe(true);
  });

  it('disables lintOnSave', () => {
    process.env.NODE_ENV = 'development';
    const config = require('../../vue.config.js');
    expect(config.lintOnSave).toBe(false);
  });

  it('does not include externals in development mode', () => {
    process.env.NODE_ENV = 'development';
    jest.resetModules();
    const config = require('../../vue.config.js');
    expect(config.configureWebpack).toBeUndefined();
  });

  it('includes vue-demi externals in production mode', () => {
    process.env.NODE_ENV = 'production';
    jest.resetModules();
    const config = require('../../vue.config.js');
    expect(config.configureWebpack).toBeDefined();
    expect(config.configureWebpack.externals).toBeDefined();
    expect(config.configureWebpack.externals['vue-demi']).toBe('vue-demi');
  });

  it('only externalizes vue-demi in production', () => {
    process.env.NODE_ENV = 'production';
    jest.resetModules();
    const config = require('../../vue.config.js');
    const externals = config.configureWebpack.externals;
    expect(Object.keys(externals)).toEqual(['vue-demi']);
  });
});
