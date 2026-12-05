import fabien from '~/resources/fabien.json';
import jsonSocieties from '~/resources/societies.json';

interface ILang {
  fr: string;
  en: string;
  [key: string]: string;
}
interface ILangArray {
  fr: string[];
  en: string[];
  [key: string]: string[];
}

interface ISocieties {
  [key: string]: {
    name: string;
    address: string;
    siteurl?: string;
    icon?: string;
  };
}

interface ICrossRef {
  crossref: string;
}

interface IExperienceAchievement {
  title: ILang;
  details: ILang[];
}

interface IExperienceImpact {
  metric: ILang;
  description: ILang;
}

interface IExperienceTestimonial {
  person: ILang;
  position: ILang;
  quote: ILang;
}

interface ICurriculumVitae {
  identity: {
    myself: {
      fullName: string;
      picture: string;
    };
  };
  followMe: {
    [key: string]: {
      label: ILang;
      url: string;
      svg: string;
    };
  };
  lookingFor: {
    experience: ICrossRef;
    presentation: ILang;
  };
  experiences: {
    [key: string]: {
      date: ILang;
      job: ILang;
      jobImage: string;
      society: ICrossRef;
      version?: string;
      client?: ILang;
      summary?: ILang;
      tags?: ILang[];
      duration?: ILang;
      achievements?: IExperienceAchievement[];
      impacts?: IExperienceImpact[];
      testimonials?: IExperienceTestimonial[];
      missions?: ILangArray;
    };
  };
  watchAndSharing: {
    [key: string]: {
      svg: string;
      date: ILang;
      title: ILang;
      description: ILang;
    };
  };
  skills: {
    [key: string]: {
      label: ILang;
      svg: string;
      items: {
        percentage: number;
        name: ILang;
      }[];
    };
  };
  educations: {
    [key: string]: {
      date?: ILang;
      dates?: number[];
      label: ILang;
      description: ILang;
    };
  };
  languages: {
    [key: string]: {
      label: ILang;
      description: ILang;
    };
  };
  certifications: {
    [key: string]: {
      date: ILang;
      label: ILang;
      image: string;
    };
  };
  hobbies: {
    [key: string]: {
      label: ILang;
      image: string;
    };
  };
}

export const Tools = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  buildValues(_this: CurriculumVitae, lang: string, input: Record<string, Record<string, any>>) {
    const entries = input;
    const result = { ...entries };
    for (const entryKey in entries) {
      result[entryKey] = Tools.localizeValue(_this, entries[entryKey], lang);
    }
    return result;
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  localizeValue(_this: CurriculumVitae, element: any, lang: string): any {
    if (element === null || element === undefined) {
      return element;
    }
    if (Array.isArray(element)) {
      return element.map(item => Tools.localizeValue(_this, item, lang));
    }
    if (typeof element === 'object') {
      if (Object.prototype.hasOwnProperty.call(element, 'crossref')) {
        return Tools.getCrossRefValue(_this, element);
      }
      if (Object.prototype.hasOwnProperty.call(element, 'fr')
        || Object.prototype.hasOwnProperty.call(element, 'en')) {
        return element[lang];
      }
      const result: Record<string, unknown> = {};
      for (const key of Object.keys(element)) {
        result[key] = Tools.localizeValue(_this, element[key], lang);
      }
      return result;
    }
    return element;
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getCrossRefValue(_this: CurriculumVitae, element: any) {
    // eslint-disable-next-line no-prototype-builtins
    if (element.hasOwnProperty('crossref')) {
      const crossref = element.crossref.split('.') as string[];
      let subElement = _this[crossref[0] as keyof typeof _this];
      crossref.shift();
      for (const ref of crossref) {
        subElement = subElement[ref as keyof typeof subElement];
      }
      return subElement;
    }
    return element;
  },

  getLangValue(element: string | ILang, lang: string): string {
    // eslint-disable-next-line no-prototype-builtins
    if (typeof element !== 'string' && (element.hasOwnProperty('fr') || element.hasOwnProperty('en'))) {
      return element[lang] as string;
    }
    return element as string;
  },
};

export default class CurriculumVitae {
  private readonly lang: string;

  private readonly curriculumVitae: ICurriculumVitae;
  // It is called dynamicaly by eval()
  private readonly societies: ISocieties;

  public constructor(lang = 'fr') {
    this.lang = lang;
    this.curriculumVitae = fabien;
    this.societies = jsonSocieties;
  }

  public getFullName() {
    return this.curriculumVitae.identity.myself.fullName;
  }

  public getPicture() {
    return this.curriculumVitae.identity.myself.picture;
  }

  public getLastJob() {
    const { experience } = this.curriculumVitae.lookingFor;
    const result = Tools.getCrossRefValue(this, experience);
    return Tools.getLangValue(result, this.lang);
  }

  public getPresentation() {
    return this.curriculumVitae.lookingFor.presentation[this.lang];
  }

  public getFollowMe() {
    return Tools.buildValues(this, this.lang, this.curriculumVitae.followMe);
  }

  public getExperiences() {
    return Tools.buildValues(
      this,
      this.lang,
      this.curriculumVitae.experiences,
    );
  }

  public getWatchAndSharing() {
    return Tools.buildValues(
      this,
      this.lang,
      this.curriculumVitae.watchAndSharing,
    );
  }

  public getSkills() {
    const { skills } = this.curriculumVitae;
    // Clone the object not to alter it
    const result: Record<string, {
      label: string;
      svg: string;
      items: {
        percentage: number;
        label: string;
      }[];
    }> = {};
    for (const [skillsGroupKey, skillGroup] of Object.entries(skills)) {
      result[skillsGroupKey] = {
        items: skillGroup.items.map(item => ({
          label: Tools.getLangValue(item.name, this.lang),
          percentage: item.percentage,
        })),
        label: Tools.getLangValue(skillGroup.label, this.lang),
        svg: skillGroup.svg,
      };
    }
    return result;
  }

  public getEducations() {
    return Tools.buildValues(this, this.lang, this.curriculumVitae.educations);
  }

  public getLanguages() {
    return Tools.buildValues(this, this.lang, this.curriculumVitae.languages);
  }

  public getCertifications() {
    return Tools.buildValues(
      this,
      this.lang,
      this.curriculumVitae.certifications,
    );
  }

  public getHobbies() {
    return Tools.buildValues(this, this.lang, this.curriculumVitae.hobbies);
  }
}
