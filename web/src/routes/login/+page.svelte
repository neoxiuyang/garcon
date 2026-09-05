<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { getAuth } from '$lib/context';
	import * as m from '$lib/paraglide/messages.js';
	import Eye from '@lucide/svelte/icons/eye';
	import EyeOff from '@lucide/svelte/icons/eye-off';
	import { safeLoginReturnTo } from './login-return-to';

	const auth = getAuth();

	let username = $state('');
	let password = $state('');
	let isSubmitting = $state(false);
	let error = $state('');
	let showPassword = $state(false);

	function getReturnTo(): string {
		return safeLoginReturnTo(page.url.searchParams.get('returnTo'));
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';

		if (!username || !password) {
			error = m.auth_login_errors_required_fields();
			return;
		}

		isSubmitting = true;
		const result = await auth.login(username, password);
		if (!result.success) {
			error = result.error || m.auth_login_errors_invalid_credentials();
		} else {
			try {
				await goto(getReturnTo());
			} catch {
				error = m.auth_login_errors_navigation_failed();
			}
		}
		isSubmitting = false;
	}
</script>

<svelte:head>
	<title>Sign in to Garcon | neoxiuyang.com</title>
	<meta
		name="description"
		content="Sign in to the private self-hosted Garcon coding workspace at garcon.neoxiuyang.com."
	/>
	<link rel="canonical" href="https://garcon.neoxiuyang.com/login" />
	<meta property="og:title" content="Sign in to Garcon | neoxiuyang.com" />
	<meta
		property="og:description"
		content="Private self-hosted Garcon coding workspace for authorized users."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://garcon.neoxiuyang.com/login" />
</svelte:head>

<div class="relative flex min-h-dvh items-center justify-center bg-background px-4 py-8">
	<div
		class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.08),transparent_42%)]"
	></div>

	<div class="relative w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-lg">
		<div class="mb-5 text-center">
			<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
				{m.auth_login_badge()}
			</p>
			<h1 class="mt-2 text-xl font-semibold text-foreground">{m.auth_login_title()}</h1>
			<p class="mt-2 text-sm leading-6 text-muted-foreground">{m.auth_login_description()}</p>
		</div>

		<form action="/api/v1/auth/login" method="post" onsubmit={handleSubmit} class="space-y-4">
			<div>
				<label for="username" class="mb-1 block text-sm font-medium text-foreground">
					{m.auth_login_username()}
				</label>
				<Input
					type="text"
					id="username"
					name="username"
					autocomplete="username"
					autocapitalize="none"
					spellcheck={false}
					bind:value={username}
					placeholder={m.auth_login_placeholders_username()}
					autocomplete="username"
					autocapitalize="none"
					spellcheck="false"
					required
					disabled={isSubmitting}
				/>
			</div>

			<div>
				<label for="password" class="mb-1 block text-sm font-medium text-foreground">
					{m.auth_login_password()}
				</label>
				<div class="relative">
					<Input
						type={showPassword ? 'text' : 'password'}
						id="password"
						name="password"
						autocomplete="current-password"
						bind:value={password}
						placeholder={m.auth_login_placeholders_password()}
						autocomplete="current-password"
						required
						disabled={isSubmitting}
						class="pr-10"
					/>
					<Button
						type="button"
						variant="ghost"
						size="icon"
						class="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
						onclick={() => (showPassword = !showPassword)}
						aria-label={showPassword ? m.auth_password_hide() : m.auth_password_show()}
					>
						{#if showPassword}
							<EyeOff class="size-4" />
						{:else}
							<Eye class="size-4" />
						{/if}
					</Button>
				</div>
			</div>

			{#if error}
				<div class="rounded-md border border-status-error-border bg-status-error p-3">
					<p class="text-sm text-status-error-foreground">{error}</p>
				</div>
			{/if}

			<div class="pt-2">
				<Button type="submit" class="w-full" disabled={isSubmitting}>
					{isSubmitting ? m.auth_login_loading() : m.auth_login_submit()}
				</Button>
			</div>
		</form>

		<div class="mt-5 border-t border-border pt-4 text-center">
			<p class="text-xs leading-5 text-muted-foreground">{m.auth_login_credential_notice()}</p>
			<a
				href="https://github.com/neoxiuyang/garcon"
				target="_blank"
				rel="noreferrer"
				class="mt-2 inline-block text-xs font-medium text-foreground underline underline-offset-4"
			>
				{m.auth_login_source_link()}
			</a>
		</div>
	</div>
</div>
