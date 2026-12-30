/** The str8 mark, redrawn as vectors from public brand artwork. */
export function BrandMark({ className }: { className?: string }) {
	return (
		<svg viewBox="625 468 500 514" aria-hidden="true" className={className} fill="currentColor">
			<path d="M937 633V570L866 528 795 570V645L981 784V905L866 973 751 905V835L795 813V879L866 921 937 879V804L751 666V545L866 476 981 545V610Z" />
			<g className="mark-arrow">
				<path d="M633 823 803 733 840 762 653 860Z" />
				<path d="M891 686 1031 612 1016 585 1115 592 1065 679 1050 652 930 714Z" />
			</g>
		</svg>
	);
}
