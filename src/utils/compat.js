import { isVue2 } from 'vue-demi';

/**
 * Normalize attributes for Vue 2/3 render function compatibility.
 * In Vue 2, attributes must be wrapped in { attrs: { ... } }.
 * In Vue 3, attributes are passed flat.
 */
export function createAttrs(attrs) {
  return isVue2 ? { attrs } : attrs;
}

/**
 * Normalize event listeners for Vue 2/3 render function compatibility.
 * In Vue 2, events use { on: { click: handler } }.
 * In Vue 3, events use { onClick: handler }.
 */
export function createListeners(events) {
  if (isVue2) {
    return { on: events };
  }
  const listeners = {};
  for (const [name, handler] of Object.entries(events)) {
    listeners[`on${name.charAt(0).toUpperCase()}${name.slice(1)}`] = handler;
  }
  return listeners;
}

/**
 * Create a merged props object compatible with both Vue 2 and Vue 3 render functions.
 * Combines attributes and event listeners into the correct format.
 */
export function createProps({ attrs = {}, events = {} } = {}) {
  if (isVue2) {
    return {
      attrs,
      on: events,
    };
  }
  const listeners = {};
  for (const [name, handler] of Object.entries(events)) {
    listeners[`on${name.charAt(0).toUpperCase()}${name.slice(1)}`] = handler;
  }
  return { ...attrs, ...listeners };
}
