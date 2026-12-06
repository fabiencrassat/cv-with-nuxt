<template>
  <article class="experience-v2 space-y-5">
    <div
      class="experience-intro grid items-stretch gap-4"
      :class="{
        'sm:grid-cols-[12rem_minmax(0,1fr)]': experience.jobImage,
        'experience-intro--with-image': experience.jobImage,
      }"
    >
      <div
        v-if="experience.jobImage"
        class="min-h-40 overflow-hidden rounded-lg sm:min-h-0"
      >
        <img
          :src="experience.jobImage"
          alt=""
          aria-hidden="true"
          class="h-full min-h-40 w-full object-cover sm:min-h-full"
        >
      </div>

      <div class="space-y-5">
        <header class="space-y-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-blue-700">
              {{ experience.client }}
            </p>
            <h2 class="mb-2 text-xl font-bold">
              {{ experience.job }}
            </h2>
          </div>

          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <CardDates :date="experience.date" />
            <span
              v-if="experience.duration"
              class="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700"
            >
              {{ experience.duration }}
            </span>
          </div>

          <p class="text-gray-700">
            {{ experience.summary }}
          </p>
        </header>

        <ul
          v-if="experience.tags?.length"
          class="flex flex-wrap gap-2"
          :aria-label="$t('experiences.tags')"
        >
          <li
            v-for="tag in experience.tags"
            :key="tag"
            class="rounded-full border border-blue-200 px-3 py-1 text-sm font-medium text-blue-800"
          >
            {{ tag }}
          </li>
        </ul>
      </div>
    </div>

    <div v-if="hasDetails">
      <button
        class="experience-details-toggle -mx-4 flex min-h-10 w-[calc(100%+2rem)] items-center justify-between border-y border-blue-200 bg-blue-50 px-4 py-2 text-left text-blue-900 transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
        type="button"
        :aria-expanded="detailsExpanded"
        :aria-controls="detailsId"
        @click="detailsExpanded = !detailsExpanded"
      >
        <span class="experience-details-label min-w-0 flex-1 truncate whitespace-nowrap text-sm font-semibold">
          {{ $t(detailsExpanded ? 'experiences.hideDetails' : 'experiences.showDetails') }} :
          {{ detailsSummary }}
        </span>
        <svg
          aria-hidden="true"
          class="ml-3 h-5 w-5 shrink-0 transition-transform duration-200 ease-in-out"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="m19 9-7 7-7-7"
          />
        </svg>
      </button>

      <div
        :id="detailsId"
        class="experience-details mt-5 space-y-5"
        :hidden="!detailsExpanded"
      >
        <section
          v-if="experience.achievements?.length"
          :aria-label="$t('experiences.achievements')"
        >
          <h3 class="mb-3 text-lg font-bold text-gray-900">
            {{ $t('experiences.achievements') }}
          </h3>
          <ul class="space-y-3">
            <li
              v-for="achievement in experience.achievements"
              :key="achievement.title"
            >
              <h4 class="font-semibold text-blue-700">
                {{ achievement.title }}
              </h4>
              <ul
                v-if="achievement.details.length"
                class="mt-1 space-y-1 border-l-2 border-blue-100 pl-4 text-sm text-gray-700"
              >
                <li
                  v-for="detail in achievement.details"
                  :key="detail"
                >
                  {{ detail }}
                </li>
              </ul>
            </li>
          </ul>
        </section>

        <section
          v-if="experience.impacts?.length"
          :aria-label="$t('experiences.impacts')"
        >
          <h3 class="mb-3 text-lg font-bold text-gray-900">
            {{ $t('experiences.impacts') }}
          </h3>
          <ul class="grid gap-3 sm:grid-cols-2">
            <li
              v-for="impact in experience.impacts"
              :key="impact.metric"
              class="rounded-lg border border-blue-100 bg-blue-50 p-4"
            >
              <p class="text-2xl font-bold leading-tight text-blue-800">
                {{ impact.metric }}
              </p>
              <p class="mt-2 text-sm text-gray-700">
                {{ impact.description }}
              </p>
            </li>
          </ul>
        </section>

        <section
          v-if="experience.testimonials?.length"
          :aria-label="$t('experiences.testimonials')"
        >
          <h3 class="mb-3 text-lg font-bold text-gray-900">
            {{ $t('experiences.testimonials') }}
          </h3>
          <blockquote
            v-for="testimonial in experience.testimonials"
            :key="testimonial.person"
            class="rounded-lg border-l-4 border-blue-700 bg-blue-50 p-5"
          >
            <p class="text-gray-800">
              {{ testimonial.quote }}
            </p>
            <footer class="mt-3 text-sm">
              <p class="font-bold text-gray-900">
                {{ testimonial.person }}
              </p>
              <p class="text-gray-600">
                {{ testimonial.position }}
              </p>
            </footer>
          </blockquote>
        </section>
      </div>
    </div>
  </article>
</template>

<script>
import { useId } from 'vue';
import CardDates from './card-dates';

export default {
  components: {
    CardDates,
  },
  props: {
    experience: {
      required: true,
      type: Object,
    },
  },
  setup() {
    return {
      detailsId: `experience-details-${useId()}`,
    };
  },
  data() {
    return {
      detailsExpanded: false,
    };
  },
  computed: {
    detailsSummary() {
      const labels = [];
      if (this.experience.achievements?.length) {
        labels.push(this.$t('experiences.achievements'));
      }
      if (this.experience.impacts?.length) {
        labels.push(this.$t('experiences.impacts'));
      }
      if (this.experience.testimonials?.length) {
        labels.push(this.$t('experiences.testimonials'));
      }
      return labels.join(' · ');
    },
    hasDetails() {
      return Boolean(this.detailsSummary);
    },
  },
};
</script>

<style scoped>
.experience-details-toggle[aria-expanded='true'] svg {
  transform: rotate(180deg);
}

@media print {
  .experience-intro {
    break-inside: avoid;
  }

  .experience-intro--with-image {
    grid-template-columns: 24mm minmax(0, 1fr) !important;
    gap: 2mm !important;
  }

  .experience-intro > div:first-child {
    width: 24mm;
    height: 24mm;
    min-height: 0;
    border-radius: 1mm;
  }

  .experience-intro img {
    width: 24mm;
    height: 24mm;
    min-height: 0;
  }

  .experience-intro header {
    gap: 1mm;
  }

  .experience-intro header > div:first-child p {
    font-size: 7pt;
  }

  .experience-intro h2 {
    margin: 0 0 1mm;
    font-size: 11pt;
    line-height: 1.15;
  }

  .experience-intro header > p {
    font-size: 8pt;
    line-height: 1.25;
  }

  .experience-intro ul {
    gap: 1mm;
  }

  .experience-intro ul li {
    padding: 0.5mm 1.5mm;
    font-size: 7pt;
  }

  .experience-details {
    margin-top: 2mm !important;
    gap: 2mm !important;
  }

  .experience-details[hidden] {
    display: block !important;
  }

  .experience-details-toggle {
    display: none !important;
  }

  .experience-details h3 {
    margin-bottom: 1mm;
    font-size: 9pt;
    break-after: avoid;
  }

  .experience-details h4 {
    break-after: avoid;
  }

  .experience-details section > ul {
    gap: 1mm;
  }

  .experience-details li {
    break-inside: avoid;
  }

  .experience-details section > ul.grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .experience-details section > ul.grid > li {
    padding: 2mm;
  }

  .experience-details section > ul.grid > li > p:first-child {
    font-size: 11pt;
  }

  .experience-details blockquote {
    padding: 2.5mm;
    break-inside: avoid;
  }
}
</style>
