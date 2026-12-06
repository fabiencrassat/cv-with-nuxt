<template>
  <div class="grid w-full grid-cols-1 gap-4">
    <div
      v-for="(skillsGroupValue, skillsGroupKey) in skills"
      :key="skillsGroupKey"
      class="flex w-full rounded-lg bg-white shadow-lg"
    >
      <div class="flex w-full items-start px-4 py-6">
        <component
          :is="skillsGroupValue.svg"
          class="mt-1 mr-4 h-10 w-10 flex-shrink-0"
        />
        <div class="min-w-0 w-full">
          <h2
            v-if="skillsGroupValue.label"
            :id="`skills-group-${skillsGroupKey}`"
            class="mt-1 mb-4 text-lg font-semibold text-gray-900"
          >
            {{ skillsGroupValue.label }}
          </h2>
          <ul
            class="flex flex-wrap gap-2"
            :aria-labelledby="skillsGroupValue.label ? `skills-group-${skillsGroupKey}` : undefined"
          >
            <li
              v-for="skill in skillsGroupValue.items"
              :key="skill.label"
              class="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800"
            >
              {{ skill.label }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BriefcaseSvgIcon from '~/components/svgIcons/briefcase';
import BrowserSvgIcon from '~/components/svgIcons/browser';
import CodeSvgIcon from '~/components/svgIcons/code';
import LaptopSvgIcon from '~/components/svgIcons/laptop';
import UserSvgIcon from '~/components/svgIcons/user';

export default {
  name: 'SkillsItem',
  components: {
    BriefcaseSvgIcon,
    BrowserSvgIcon,
    CodeSvgIcon,
    LaptopSvgIcon,
    UserSvgIcon,
  },
  props: {
    skills: {
      required: true,
      type: Object,
    },
  },
};
</script>
