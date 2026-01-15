import Image from "next/image";

export default function CardGlow({ className = "" }: { className?: string }) {
	return (
		<div
			className={`absolute w-full h-full scale-95 blur-sm group-hover:blur-2xl duration-300 delay-50 saturate-200 ${className}`}
		>
			<Image
				alt="background"
				src="/card/images/backgroundtwo.jpg"
				fill
				className="object-cover"
				draggable={false}
			/>
		</div>
	);
}