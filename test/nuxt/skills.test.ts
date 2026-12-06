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
  });

  expect(component.findAll('h2').map(heading => heading.text())).toEqual(['Agile']);
  expect(component.findAll('ul')[0]!.attributes('aria-labelledby')).toBeUndefined();
});

it('renders skills as tags instead of proficiency bars', () => {
  const component = mount(Skills, {
    props: {
      skills: {
        softwareEngineering: {
          label: 'Software Engineering',
          svg: 'CodeSvgIcon',
          items: [{ label: 'Python' }, { label: 'Software Architecture' }],
        },
      },
    },
  });

  expect(component.findAll('li').map(skill => skill.text())).toEqual([
    'Python',
    'Software Architecture',
  ]);
  expect(component.find('.grid')!.classes()).toContain('grid-cols-1');
  expect(component.find('ul').attributes('aria-labelledby'))
    .toBe('skills-group-softwareEngineering');
  expect(component.findComponent({ name: 'ProgressBar' }).exists()).toBe(false);
});
