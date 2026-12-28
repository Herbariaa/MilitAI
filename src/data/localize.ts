import { locale } from '../i18n';
import { projectBySlug, projects, type Project } from './projects';
import { projectsEn } from './projectsEn';
import { writingPieces, type WritingPiece } from './posts';

/** Return a project with English copy applied for the default locale. */
export function localizeProject(project: Project): Project {
  if (locale.value === 'zh') return project;
  const overlay = projectsEn[project.slug];
  return overlay ? { ...project, ...overlay } : project;
}

export function localizedProjects(): Project[] {
  return projects.map(localizeProject);
}

export function localizedProjectBySlug(slug: string): Project | undefined {
  const source = projectBySlug.get(slug);
  return source ? localizeProject(source) : undefined;
}

export function localizedWritingPieces(): WritingPiece[] {
  return writingPieces;
}

export function writingTitle(piece: WritingPiece): string {
  return locale.value === 'zh' ? piece.title : piece.titleEn;
}

export function writingExcerpt(piece: WritingPiece): string {
  return locale.value === 'zh' ? piece.excerpt : piece.excerptEn;
}
