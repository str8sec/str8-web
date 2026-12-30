export function NotFound() {
	return (
		<main className="wrap lost">
			<a href="/" aria-label="str8 home">
				<img src="/images/str8-logo-dark.png" alt="str8" width={1174} height={380} />
			</a>
			<h1 className="title">There’s no page here</h1>
			<p>The link may be old, or the address has a typo.</p>
			<a href="/" className="btn btn-primary">
				Go to str8sec.id
			</a>
		</main>
	);
}
