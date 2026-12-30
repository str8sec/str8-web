import { type KeyboardEvent, useMemo, useState } from "react";
import { CONSOLE_COMMANDS, FILMSTRIP_IDS } from "../data/content.ts";

export function CommandConsoleSection() {
	const [query, setQuery] = useState("");
	const [activeId, setActiveId] = useState<string>(CONSOLE_COMMANDS[0].id);

	const filtered = useMemo(() => {
		const normalized = query.trim().toLowerCase();
		if (!normalized) return CONSOLE_COMMANDS;
		return CONSOLE_COMMANDS.filter(
			(cmd) =>
				cmd.name.toLowerCase().includes(normalized) ||
				cmd.description.toLowerCase().includes(normalized) ||
				cmd.path.toLowerCase().includes(normalized),
		);
	}, [query]);

	const activeCmd =
		filtered.find((cmd) => cmd.id === activeId) ?? filtered[0] ?? CONSOLE_COMMANDS[0];

	const filmstripItems = useMemo(
		() =>
			FILMSTRIP_IDS.map((id) => CONSOLE_COMMANDS.find((cmd) => cmd.id === id)).filter(
				(item): item is (typeof CONSOLE_COMMANDS)[number] => Boolean(item),
			),
		[],
	);

	function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (!filtered.length) return;
		const currentIndex = filtered.findIndex((cmd) => cmd.id === activeCmd.id);
		if (event.key === "ArrowDown") {
			event.preventDefault();
			const next = (currentIndex + 1) % filtered.length;
			setActiveId(filtered[next].id);
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			const prev = (currentIndex - 1 + filtered.length) % filtered.length;
			setActiveId(filtered[prev].id);
		}
	}

	return (
		<section id="console" className="bg-white text-[#0F141D] py-20 sm:py-28" aria-labelledby="console-heading">
			<div className="page-gutter mx-auto max-w-[1440px]">
				<div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10 reveal-block">
					<h2 id="console-heading" className="section-h2">
						Inspect every module
					</h2>
					<p className="text-[16px] text-[#4B5565] max-w-[42ch]">
						Type to filter, use arrow keys to step through, and preview the real str8 Web Console.
					</p>
				</div>

				<div
					data-ui="command-menu"
					className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
					onKeyDown={handleKeyDown}
				>
					<div className="lg:col-span-6 space-y-5">
						<label htmlFor="console-filter" className="sr-only">
							Filter console modules
						</label>
						<input
							id="console-filter"
							type="search"
							value={query}
							onChange={(event) => {
								setQuery(event.target.value);
								const nextVal = event.target.value.trim().toLowerCase();
								const firstMatch = CONSOLE_COMMANDS.find(
									(cmd) =>
										!nextVal ||
										cmd.name.toLowerCase().includes(nextVal) ||
										cmd.description.toLowerCase().includes(nextVal),
								);
								if (firstMatch) setActiveId(firstMatch.id);
							}}
							placeholder="Find a module"
							className="cm-input"
							autoComplete="off"
						/>

						<div role="listbox" aria-label="str8 console modules" className="space-y-1">
							{filtered.length === 0 ? (
								<p className="py-6 px-3 text-[16px] text-[#4B5565]">
									No module matches "{query}". Try FIM, MITRE, Intel, or Agents.
								</p>
							) : (
								filtered.map((cmd) => {
									const isActive = cmd.id === activeCmd.id;
									return (
										<button
											key={cmd.id}
											type="button"
											role="option"
											aria-selected={isActive}
											data-active={isActive ? "true" : "false"}
											className="cm-row cursor-pointer"
											onMouseEnter={() => setActiveId(cmd.id)}
											onFocus={() => setActiveId(cmd.id)}
											onClick={() => setActiveId(cmd.id)}
										>
											<span className="flex w-full items-center justify-between gap-4">
												<span className="text-[clamp(1.375rem,2.3vw,2.25rem)] font-bold leading-[1.08] tracking-[-0.02em]">
													{cmd.name}
												</span>
												<kbd className="cm-key hidden sm:inline-flex shrink-0">{cmd.keycap}</kbd>
											</span>
											{isActive && (
												<span className="text-[15.5px] leading-relaxed text-[#E8F2FC] pt-1 max-w-[54ch]">
													{cmd.description}
												</span>
											)}
										</button>
									);
								})
							)}
						</div>
					</div>

					<div className="lg:col-span-6 space-y-5 reveal-block">
						<div className="overflow-hidden rounded-[4px] bg-[#0F141D]">
							<img
								src={activeCmd.image}
								alt={activeCmd.alt}
								className="aspect-[16/10] w-full object-cover object-top"
								loading="lazy"
							/>
						</div>
						<div className="flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#4B5565]">
							<span className="font-medium text-[#0F141D]">{activeCmd.name}</span>
							<span>
								Route <code>{activeCmd.path}</code>
							</span>
						</div>

						<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
							{filmstripItems.map((item) => {
								const selected = item.id === activeCmd.id;
								return (
									<button
										key={item.id}
										type="button"
										onClick={() => setActiveId(item.id)}
										className={`group text-left cursor-pointer rounded-[4px] overflow-hidden transition-opacity ${
											selected ? "opacity-100" : "opacity-75 hover:opacity-100"
										}`}
										aria-label={`Preview ${item.name}`}
									>
										<img
											src={item.image}
											alt={item.alt}
											className="aspect-[16/10] w-full object-cover object-top rounded-[4px]"
											loading="lazy"
										/>
										<span
											className={`mt-1.5 block text-[13px] font-medium ${
												selected ? "text-[#005EA6]" : "text-[#4B5565]"
											}`}
										>
											{item.thumbLabel}
										</span>
									</button>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
