import { projects } from './projects';
export const publications = projects.filter((project) => project.category === 'publications');
