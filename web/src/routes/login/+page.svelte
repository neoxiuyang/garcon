<script lang="ts">
	import { goto } from '$app/navigation';
	import { appPath } from '$lib/deployment/paths';
	import { page } from '$app/state';
	import SignInForm from '$lib/components/auth/SignInForm.svelte';
	import * as m from '$lib/paraglide/messages.js';
	import { safeLoginReturnTo } from './login-return-to';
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
		{#if page.url.searchParams.get('loggedOut') === 'unconfirmed'}
			<p role="alert" class="mb-4 text-sm text-destructive">{m.auth_logout_unconfirmed()}</p>
		{:else if page.url.searchParams.get('loggedOut') === 'confirmed'}
			<p role="status" class="mb-4 text-sm text-muted-foreground">{m.auth_logout_confirmed()}</p>
		{:else if page.url.searchParams.get('loggedOut') === 'peer'}
			<p role="status" class="mb-4 text-sm text-muted-foreground">{m.auth_logout_peer()}</p>
		{/if}
		{#if page.url.searchParams.get('cleanup') === 'incomplete'}
			<p role="alert" class="mb-4 text-sm text-destructive">{m.auth_logout_cleanup_incomplete()}</p>
		{/if}
		<SignInForm
			onSuccess={() => goto(appPath(safeLoginReturnTo(page.url.searchParams.get('returnTo'))))}
		/>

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
