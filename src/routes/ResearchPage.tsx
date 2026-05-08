import type { Language } from '../i18n/i18n';
import { ProjectsPage } from './ProjectsPage';

export function ResearchPage({ language, navigate }: { language: Language; navigate: (to: string) => void }) {
  return <ProjectsPage language={language} navigate={navigate} />;
}
