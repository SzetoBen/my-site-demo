import { getContentDirectories, getContentByDirectory } from 'statue-ssg/cms/content-processor';
import { siteConfig } from '../../site.config.js';

/** @type {import('./$types').LayoutServerLoad} */
export function load() {
  // Get content directories
  const directories = getContentDirectories();

  // Enhance directories with subpages data for consistent footer
  const enhancedDirectories = directories.map(directory => {
    // Get content from this directory
    const directoryContent = getContentByDirectory(directory.name);

    // FIX: Add a guard to ensure directoryContent is an array
    const subpages = Array.isArray(directoryContent)
      ? directoryContent.map((content) => ({
        title: content.metadata.title,
        url: content.url
      }))
      : []; // Return an empty array if no content is found

    // Return enhanced directory object
    return {
      ...directory,
      subpages
    };
  });

  return {
    globalDirectories: enhancedDirectories,
    searchConfig: siteConfig.search || null,
    navbarConfig: siteConfig.navbar || null
  };
} 