/** Same chain as compute_audit_hash / verify_audit_chain in str8's scripts/fleet/soc_ops.py. */

export interface AuditFields {
	ts: string;
	actor: string;
	role: string;
	action: string;
	target: string;
	status: string;
	ip: string;
	detail: string;
}

export interface AuditEntry extends AuditFields {
	prevHash: string;
	entryHash: string;
}

export async function sha256Hex(data: BufferSource): Promise<string> {
	const digest = await crypto.subtle.digest("SHA-256", data);
	return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function auditHash(prevHash: string, f: AuditFields): Promise<string> {
	const raw = [prevHash, f.ts, f.actor, f.role, f.action, f.target, f.status, f.ip, f.detail].join(
		"|",
	);
	return sha256Hex(new TextEncoder().encode(raw));
}

export async function buildChain(rows: readonly AuditFields[]): Promise<AuditEntry[]> {
	const chain: AuditEntry[] = [];
	let prevHash = "GENESIS";
	for (const row of rows) {
		// Each hash needs the one before it, so this cannot run in parallel.
		// oxlint-disable-next-line no-await-in-loop
		const entryHash = await auditHash(prevHash, row);
		chain.push({ ...row, prevHash, entryHash });
		prevHash = entryHash;
	}
	return chain;
}

/** Index of the first entry that no longer matches, or -1 when the chain holds. */
export async function firstBrokenEntry(chain: readonly AuditEntry[]): Promise<number> {
	const computed = await Promise.all(chain.map((entry) => auditHash(entry.prevHash, entry)));
	return chain.findIndex(
		(entry, i) =>
			computed[i] !== entry.entryHash || (i > 0 && entry.prevHash !== chain[i - 1]?.entryHash),
	);
}
