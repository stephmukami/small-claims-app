import { mount } from '@vue/test-utils';
import ExampleComponent from '@/components/ExampleComponent.vue';

describe('ExampleComponent.vue', () => {
  it('renders correctly', () => {
    const wrapper = mount(ExampleComponent);
    expect(wrapper.exists()).toBe(true);
  });

  it('has the correct default data', () => {
    const wrapper = mount(ExampleComponent);
    expect(wrapper.vm.someDataProperty).toBe('default value');
  });

  it('calls the correct method when button is clicked', async () => {
    const wrapper = mount(ExampleComponent);
    await wrapper.find('button').trigger('click');
    expect(wrapper.vm.someMethod).toHaveBeenCalled();
  });
});