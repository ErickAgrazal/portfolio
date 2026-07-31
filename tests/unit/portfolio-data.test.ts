import { describe, expect, it } from 'vitest';
import {
  portfolioData,
  validatePortfolioData,
  type PortfolioData,
} from '../../src/data/portfolio';

const copy = (): PortfolioData => structuredClone(portfolioData);

describe('portfolio content validation', () => {
  it('accepts the shipped portfolio data', () => {
    expect(validatePortfolioData(copy())).toBe(true);
  });

  it('rejects duplicate project ids', () => {
    const data = copy();
    data.flagships[1]!.id = data.flagships[0]!.id;
    expect(() => validatePortfolioData(data)).toThrow('duplicate project id');
  });

  it('rejects an empty flagship evidence list', () => {
    const data = copy();
    data.flagships[0]!.evidence = [];
    expect(() => validatePortfolioData(data)).toThrow('evidence');
  });

  it('rejects a non-HTTPS public project URL', () => {
    const data = copy();
    data.flagships[0]!.publicUrl = 'http://finbutler.ai';
    expect(() => validatePortfolioData(data)).toThrow('HTTPS');
  });

  it('rejects a non-HTTPS archive source URL', () => {
    const data = copy();
    data.archive[2]!.sourceUrl = 'http://github.com/ErickAgrazal/control-de-estaciones';
    expect(() => validatePortfolioData(data)).toThrow('HTTPS');
  });

  it('requires visible attribution for upstream-derived systems', () => {
    const data = copy();
    data.supportingSystems[0]!.attribution = '';
    expect(() => validatePortfolioData(data)).toThrow('attribution');
  });

  it('does not contain removed archive projects', () => {
    const names = portfolioData.archive.map((project) => project.name);
    expect(names).not.toContain('Reparaciones');
    expect(names).not.toContain('Event Tracker and Crawler');
    expect(names).not.toContain('RPC Feed');
  });
});
