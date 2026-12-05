import { mount } from '@vue/test-utils';
import { expect, it } from 'vitest';
import Skills from '../../app/components/skills.vue';

it('omits empty skill group headings', () => {
  const component = mount(Skills, {
    props: {
      skills: {
        chatgpt: { label: '', svg: 'BrowserSvgIcon', items: [] },
        agile: { label: 'Agile', svg: 'BrowserSvgIcon', items: [] },
      },
    },
    global: {
      stubs: ['ProgressBar'],
    },
  });

  expect(component.findAll('h2').map(heading => heading.text())).toEqual(['Agile']);
});
