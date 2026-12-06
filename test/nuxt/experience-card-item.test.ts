import { mount } from '@vue/test-utils';
import { expect, it } from 'vitest';
import CardItem from '../../app/components/experiences/card-item.vue';

const mountCard = (experience: Record<string, unknown>) => mount(CardItem, {
  props: { experience },
  global: {
    mocks: { $t: (key: string) => key },
  },
});

it('toggles V2 achievements and impacts with an accessible full-width control', async () => {
  const component = mountCard({
    version: 'V2',
    client: 'BP2S',
    date: '2021 - 2023',
    duration: '21 months',
    job: 'Agile, Craft & DevOps Coach',
    summary: 'Supporting business and IT teams.',
    jobImage: '/img/experiences/BNPP.webp',
    society: { name: 'Reacteev', address: 'Paris, France' },
    tags: ['Agile transformation'],
    achievements: [
      { title: 'Improved collaboration', details: ['Daily exchanges'] },
      { title: 'Coached other teams', details: [] },
    ],
    impacts: [
      { metric: '2 business areas', description: 'Improved effectiveness.' },
    ],
  });

  expect(component.text()).toContain('BP2S');
  expect(component.text()).not.toContain('V2');
  expect(component.find('.experience-intro img').attributes('src')).toBe('/img/experiences/BNPP.webp');
  expect(component.find('article h2').text()).toBe('Agile, Craft & DevOps Coach');
  const toggle = component.find('.experience-details-toggle');
  const details = component.find('.experience-details');
  const label = component.find('.experience-details-label');
  expect(toggle.classes()).toContain('w-[calc(100%+2rem)]');
  expect(label.classes()).toContain('whitespace-nowrap');
  expect(label.text()).toContain('experiences.showDetails');
  expect(label.text()).toContain('experiences.achievements');
  expect(label.text()).toContain('experiences.impacts');
  expect(label.text()).not.toContain('experiences.testimonials');
  expect(toggle.attributes('aria-expanded')).toBe('false');
  expect(toggle.attributes('aria-controls')).toBe(details.attributes('id'));
  expect(details.attributes('hidden')).toBeDefined();
  await toggle.trigger('click');
  expect(toggle.attributes('aria-expanded')).toBe('true');
  expect(details.attributes('hidden')).toBeUndefined();
  expect(label.text()).toContain('experiences.hideDetails');
  expect(component.text()).toContain('Agile transformation');
  expect(component.text()).toContain('Improved collaboration');
  expect(component.text()).toContain('Daily exchanges');
  expect(component.text()).toContain('2 business areas');
  expect(component.findAll('h3').map(heading => heading.text())).toEqual([
    'experiences.achievements',
    'experiences.impacts',
  ]);
});

it('keeps the legacy missions layout when no V2 version is set', () => {
  const component = mountCard({
    date: '2021 - 2023',
    job: 'Agile Coach',
    society: { name: 'Reacteev', address: 'Paris, France' },
    missions: ['Legacy mission'],
  });

  expect(component.text()).toContain('Legacy mission');
  expect(component.text()).not.toContain('experiences.achievements');
});

it('renders a legacy experience when missions are absent', () => {
  const component = mountCard({
    date: '2021 - 2023',
    job: 'Agile Coach',
    society: { name: 'Reacteev', address: 'Paris, France' },
  });

  expect(component.text()).toContain('Agile Coach');
  expect(component.find('.experience-details-toggle').exists()).toBe(false);
});

it('omits empty optional V2 sections', () => {
  const component = mountCard({
    version: 'V2',
    client: 'BP2S',
    date: '2021 - 2023',
    job: 'Agile Coach',
    summary: 'Supporting business and IT teams.',
    society: { name: 'Reacteev', address: 'Paris, France' },
    tags: [],
    achievements: [],
    impacts: [],
  });

  expect(component.find('ul[aria-label="experiences.tags"]').exists()).toBe(false);
  expect(component.find('section[aria-label="experiences.achievements"]').exists()).toBe(false);
  expect(component.find('section[aria-label="experiences.impacts"]').exists()).toBe(false);
  expect(component.find('.experience-details-toggle').exists()).toBe(false);
  expect(component.find('.experience-intro header span.bg-gray-100').exists()).toBe(false);
});

it('includes testimonials in the details toggle', async () => {
  const component = mountCard({
    version: 'V2',
    client: 'THALES Global Services',
    date: '2019 - 2020',
    duration: '6 months',
    job: 'Agile & DevOps Coach',
    summary: 'Supporting an agile transformation.',
    society: { name: 'Reacteev', address: 'Paris, France' },
    testimonials: [
      {
        person: 'Mehdi M.',
        position: 'IS/IT Solution Architect',
        quote: 'Fabien quickly understood our constraints.',
      },
    ],
  });

  expect(component.find('section[aria-label="experiences.testimonials"]').exists()).toBe(true);
  const toggle = component.find('.experience-details-toggle');
  expect(toggle.find('.experience-details-label').text()).toContain('experiences.testimonials');
  expect(toggle.find('.experience-details-label').text()).not.toContain('experiences.achievements');
  expect(component.find('.experience-details').attributes('hidden')).toBeDefined();
  await toggle.trigger('click');
  expect(component.find('.experience-details').attributes('hidden')).toBeUndefined();
  expect(component.text()).toContain('Mehdi M.');
  expect(component.text()).toContain('IS/IT Solution Architect');
  expect(component.text()).toContain('Fabien quickly understood our constraints.');
});
