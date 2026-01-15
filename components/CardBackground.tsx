import Image from "next/image";

export default function CardBackground() {
	return (
		<div className="absolute top-0 left-0 -z-10 h-full w-full flex items-center justify-center scale-150 saturate-200 brightness-75 blur-3xl">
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