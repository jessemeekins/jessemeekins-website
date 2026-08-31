import { describe, expect, it } from 'vitest';
import { projects, projectCategories } from '../src/data/projects';
import { services } from '../src/data/services';
import { siteConfig } from '../src/config/site';

describe('portfolio content', () => {
  it('contains every required service', () => {
    expect(services.map((service) => service.title)).toEqual([
      'Project Management',
      'Systems Analysis',
      'Software Development',
      'Technology Integration',
      'Process & Workflow Improvement',
      'Technical Documentation',
    ]);
  });

  it('uses unique project slugs and complete required fields', () => {
    expect(projects).toHaveLength(4);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(
      projects.length,
    );

    for (const project of projects) {
      expect(project.title).toBeTruthy();
      expect(project.shortDescription).toBeTruthy();
      expect(project.role).toBeTruthy();
      expect(project.problem).toBeTruthy();
      expect(project.approach).toBeTruthy();
      expect(project.capabilities.length).toBeGreaterThan(0);
      expect(project.outcome).toBeTruthy();
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it('derives categories from the project records', () => {
    expect(projectCategories).toEqual([
      ...new Set(projects.map((project) => project.category)),
    ]);
  });

  it('uses safe empty optional contact values', () => {
    expect(siteConfig.email).toBe('');
    expect(siteConfig.resumePath).toBe('');
    expect(siteConfig.social).toEqual([]);
  });

  it('uses personal public navigation labels', () => {
    expect(siteConfig.navigation.map((item) => item.label)).toContain(
      'What I Do',
    );
    expect(siteConfig.navigation.map((item) => item.label)).toContain(
      'Selected Work',
    );
  });

  it('avoids agency-style phrases in centralized public content', () => {
    const content = JSON.stringify({
      siteConfig,
      services,
      projects,
    }).toLowerCase();
    for (const phrase of [
      'our team',
      'our firm',
      'client success',
      'enterprise solutions',
      'delivery excellence',
      'operational transformation',
    ]) {
      expect(content).not.toContain(phrase);
    }
  });

  it('uses the production canonical origin', () => {
    expect(siteConfig.siteUrl).toBe('https://jessemeekins.com');
  });
});
