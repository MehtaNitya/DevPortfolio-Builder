import { useEffect, useState } from 'react';
import { defaultPortfolio } from '../data/defaultPortfolio';

const STORAGE_KEY = 'devportfolio-builder-state';

function readInitialState() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    return defaultPortfolio;
  }

  return defaultPortfolio;
}

function generateDraft(profile) {
  const name = profile.name || 'Your Name';
  const title = profile.title || 'Full-stack builder';
  const location = profile.location || 'Remote';

  return {
    title: `${title} focused on product systems and memorable digital experiences`,
    bio: `${name} builds resilient web products with a strong eye for visual detail, performance, and user trust. Based in ${location}, they partner with ambitious teams to ship interfaces that feel sharp, fast, and unmistakably premium.`,
    projects: [
      {
        name: 'Launchpad OS',
        summary: 'A portfolio-grade command center for founders to manage launches, content systems, and campaign analytics from a single workspace.',
        stack: 'React, Tailwind CSS, Supabase',
        link: 'https://launchpados.example',
      },
      {
        name: 'Motion Commerce',
        summary: 'A conversion-focused storefront experience with modular CMS sections, animated storytelling, and performance-first rendering.',
        stack: 'Next.js, Motion, Stripe',
        link: 'https://motioncommerce.example',
      },
    ],
  };
}

export function usePortfolioBuilder() {
  const [portfolio, setPortfolio] = useState(readInitialState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
  }, [portfolio]);

  const setTheme = (theme) => setPortfolio((prev) => ({ ...prev, theme }));
  const setMode = (mode) => setPortfolio((prev) => ({ ...prev, mode }));
  const setDevice = (device) => setPortfolio((prev) => ({ ...prev, device }));

  const updateField = (group, field, value) => {
    setPortfolio((prev) => ({
      ...prev,
      [group]: {
        ...prev[group],
        [field]: value,
      },
    }));
  };

  const updateListItem = (list, index, field, value) => {
    setPortfolio((prev) => ({
      ...prev,
      [list]: prev[list].map((item, itemIndex) => {
        if (itemIndex !== index) {
          return item;
        }

        if (typeof item === 'string') {
          return value;
        }

        return {
          ...item,
          [field]: value,
        };
      }),
    }));
  };

  const addListItem = (list, value) => {
    setPortfolio((prev) => ({
      ...prev,
      [list]: [...prev[list], value],
    }));
  };

  const removeListItem = (list, index) => {
    setPortfolio((prev) => ({
      ...prev,
      [list]: prev[list].filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const reorderSections = (startIndex, endIndex) => {
    setPortfolio((prev) => {
      const nextOrder = [...prev.sectionOrder];
      const [moved] = nextOrder.splice(startIndex, 1);
      nextOrder.splice(endIndex, 0, moved);
      return { ...prev, sectionOrder: nextOrder };
    });
  };

  const toggleSection = (sectionId) => {
    setPortfolio((prev) => ({
      ...prev,
      visibleSections: {
        ...prev.visibleSections,
        [sectionId]: !prev.visibleSections[sectionId],
      },
    }));
  };

  const inlineUpdateSection = (section, indexOrField, value, nestedField) => {
    setPortfolio((prev) => {
      if (section === 'profile') {
        return {
          ...prev,
          profile: {
            ...prev.profile,
            [indexOrField]: value,
          },
        };
      }

      if (section === 'skills') {
        return {
          ...prev,
          skills: prev.skills.map((skill, index) => (index === indexOrField ? value : skill)),
        };
      }

      return {
        ...prev,
        [section]: prev[section].map((item, index) =>
          index === indexOrField
            ? {
                ...item,
                [nestedField]: value,
              }
            : item,
        ),
      };
    });
  };

  const generateAiDraft = () => {
    setPortfolio((prev) => {
      const draft = generateDraft(prev.profile);
      return {
        ...prev,
        profile: {
          ...prev.profile,
          title: draft.title,
          bio: draft.bio,
        },
        projects: draft.projects,
      };
    });
  };

  return {
    portfolio,
    setTheme,
    setMode,
    setDevice,
    updateField,
    updateListItem,
    addListItem,
    removeListItem,
    reorderSections,
    toggleSection,
    inlineUpdateSection,
    generateAiDraft,
  };
}
