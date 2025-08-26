const { validatePassword } = require('./chart');

describe('validatePassword', () => {
	test('should return true for a valid strong password', () => {
		const password = 'Strong@123';
		expect(validatePassword(password)).toBe(true);
	});

	test('should return false for a password without an uppercase letter', () => {
		const password = 'weak@123';
		expect(validatePassword(password)).toBe(false);
	});

	test('should return false for a password without a lowercase letter', () => {
		const password = 'WEAK@123';
		expect(validatePassword(password)).toBe(false);
	});

	test('should return false for a password without a number', () => {
		const password = 'Weak@Password';
		expect(validatePassword(password)).toBe(false);
	});

	test('should return false for a password without a special character', () => {
		const password = 'Weak1234';
		expect(validatePassword(password)).toBe(false);
	});

	test('should return false for a password shorter than 8 characters', () => {
		const password = 'W@1a';
		expect(validatePassword(password)).toBe(false);
	});

	test('should return true for a password with exactly 8 characters meeting all criteria', () => {
		const password = 'Str@1234';
		expect(validatePassword(password)).toBe(true);
	});

	test('should return false for an empty password', () => {
		const password = '';
		expect(validatePassword(password)).toBe(false);
	});
});