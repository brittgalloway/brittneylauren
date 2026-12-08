import { describe, it, expect } from 'vitest';
import { validateName, validateEmail } from './validation.js';

describe('validateName', () => {
  it('accepts ordinary names', () => {
    expect(validateName('Jane Doe')).toBe('');
    expect(validateName('  Jane  ')).toBe('');
  });

  it('accepts letters from any language', () => {
    expect(validateName('José')).toBe('');
    expect(validateName('李雷')).toBe('');
    expect(validateName('Zoë-Marie')).toBe('');
  });

  it('accepts a name that also contains digits, as long as there is a letter', () => {
    expect(validateName('123 Jane')).toBe('');
  });

  it('rejects blank and whitespace-only names', () => {
    expect(validateName('')).toBe('Please enter your name.');
    expect(validateName('   ')).toBe('Please enter your name.');
    expect(validateName(undefined)).toBe('Please enter your name.');
  });

  it('rejects names with no letters', () => {
    expect(validateName('12345')).toBe('Please enter a valid name.');
    expect(validateName('!!!')).toBe('Please enter a valid name.');
  });
});

describe('validateEmail', () => {
  it('accepts a normal address', () => {
    expect(validateEmail('jane@example.com')).toBe('');
    expect(validateEmail('  jane@example.com  ')).toBe('');
  });

  it('rejects blank input', () => {
    expect(validateEmail('')).toBe('Please enter your email address.');
    expect(validateEmail('   ')).toBe('Please enter your email address.');
  });

  it('rejects malformed addresses', () => {
    const message = 'Enter a valid email address.';
    expect(validateEmail('janeexample.com')).toBe(message); // no @
    expect(validateEmail('jane@example')).toBe(message); // no domain dot
    expect(validateEmail('jane doe@example.com')).toBe(message); // space
    expect(validateEmail('not-an-email')).toBe(message);
  });
});
