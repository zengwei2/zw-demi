const { mount } = require('@vue/test-utils');
const App = require('../../src/App.js');

const AppComponent = App.default || App;

describe('App.js component', () => {
  it('has the correct component name', () => {
    expect(AppComponent.name).toBe('AppV');
  });

  it('initializes val to 1 in setup', () => {
    const wrapper = mount(AppComponent);
    expect(wrapper.vm.val).toBe(1);
  });

  it('renders the initial val value', () => {
    const wrapper = mount(AppComponent);
    expect(wrapper.text()).toContain('1');
  });

  it('renders a button element', () => {
    const wrapper = mount(AppComponent);
    const button = wrapper.find('button');
    expect(button.exists()).toBe(true);
  });

  it('increments val when the button is clicked', async () => {
    const wrapper = mount(AppComponent);
    expect(wrapper.vm.val).toBe(1);

    const button = wrapper.find('button');
    await button.trigger('click');
    expect(wrapper.vm.val).toBe(2);
  });

  it('increments val multiple times on repeated clicks', async () => {
    const wrapper = mount(AppComponent);
    const button = wrapper.find('button');

    await button.trigger('click');
    await button.trigger('click');
    await button.trigger('click');
    expect(wrapper.vm.val).toBe(4);
  });

  it('renders with id="app" on root div', () => {
    const wrapper = mount(AppComponent);
    const rootDiv = wrapper.find('#app');
    expect(rootDiv.exists()).toBe(true);
  });

  it('logs version info in created hook', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    mount(AppComponent);

    const versionCall = consoleSpy.mock.calls.find(
      (call) => call[0] === 'version'
    );
    const isVue2Call = consoleSpy.mock.calls.find(
      (call) => call[0] === 'isVue2'
    );
    const isVue3Call = consoleSpy.mock.calls.find(
      (call) => call[0] === 'isVue3'
    );

    expect(versionCall).toBeDefined();
    expect(isVue2Call).toBeDefined();
    expect(isVue3Call).toBeDefined();

    consoleSpy.mockRestore();
  });

  it('has a click method that increments val', () => {
    const wrapper = mount(AppComponent);
    wrapper.vm.click();
    expect(wrapper.vm.val).toBe(2);
    wrapper.vm.click();
    expect(wrapper.vm.val).toBe(3);
  });
});
