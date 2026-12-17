import { mount } from '@vue/test-utils';
import InputMask from './InputMask.vue';

describe('InputMask.vue', () => {
    it('should exist', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99-999999',
                placeholder: '99-999999'
            }
        });

        expect(wrapper.find('.p-inputmask.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-inputmask.p-component').attributes().placeholder).toBe('99-999999');

        const event = { target: { value: '1' } };

        await wrapper.vm.onInput(event);

        expect(wrapper.emitted()['update:modelValue'][0]).toEqual(['1']);
    });

    it('should not emit a stale unmasked value when modelValue is cleared', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: '12345',
                mask: '99999',
                unmask: true
            }
        });

        expect(wrapper.vm.$el.value).toBe('12345');
        expect(wrapper.vm.getUnmaskedValue()).toBe('12345');

        await wrapper.setProps({ modelValue: null });
        wrapper.vm.updateValue();

        const emitted = wrapper.emitted()['update:modelValue'];

        expect(emitted[emitted.length - 1]).toEqual(['']);
        expect(wrapper.vm.getUnmaskedValue()).toBe('');
    });

    it('keydown event', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99/99/9999'
            }
        });

        const event = { target: { value: '1' } };

        await wrapper.vm.onKeyDown(event);

        expect(wrapper.emitted().keydown[0]).toEqual([event]);
    });
});
