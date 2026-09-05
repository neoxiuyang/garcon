import { fireEvent, render, screen } from '@testing-library/svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
	login: vi.fn(),
	goto: vi.fn(),
}));

vi.mock('$app/navigation', () => ({ goto: mocks.goto }));
vi.mock('$app/state', () => ({
	page: { url: new URL('https://garcon.neoxiuyang.com/login') },
}));
vi.mock('$lib/context', () => ({
	getAuth: () => ({ login: mocks.login }),
}));

import LoginPage from './+page.svelte';

describe('Garcon login page', () => {
	beforeEach(() => {
		mocks.login.mockReset();
		mocks.goto.mockReset();
		mocks.login.mockResolvedValue({ success: false, error: 'Invalid credentials' });
	});

	it('declares a same-origin POST credential form with explicit browser semantics', () => {
		const { container } = render(LoginPage);
		const form = container.querySelector('form');
		const username = screen.getByLabelText('Username');
		const password = screen.getByLabelText('Password');

		expect(form?.getAttribute('method')).toBe('post');
		expect(form?.getAttribute('action')).toBe('/api/v1/auth/login');
		expect(username.getAttribute('name')).toBe('username');
		expect(username.getAttribute('autocomplete')).toBe('username');
		expect(password.getAttribute('name')).toBe('password');
		expect(password.getAttribute('autocomplete')).toBe('current-password');
		expect(screen.getByText(/private self-hosted workspace/i)).toBeTruthy();
		expect(screen.getByText(/operated at garcon\.neoxiuyang\.com/i)).toBeTruthy();
	});

	it('preserves the existing Garcon authentication call', async () => {
		const { container } = render(LoginPage);
		await fireEvent.input(screen.getByLabelText('Username'), { target: { value: 'neo' } });
		await fireEvent.input(screen.getByLabelText('Password'), { target: { value: 'secret' } });
		const form = container.querySelector('form');
		if (!form) throw new Error('Expected login form');
		await fireEvent.submit(form);

		expect(mocks.login).toHaveBeenCalledWith('neo', 'secret');
	});
});
