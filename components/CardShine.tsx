import { useLayoutEffect, useRef } from "react";

export default function CardShine({
	rotation,
	isHovered,
}: {
	rotation: { x: number; y: number };
	isHovered: boolean;
}) {
	const lastRotation = useRef(rotation);

	useLayoutEffect(() => {
		if (isHovered) {
			lastRotation.current = rotation;
		}
	}, [rotation, isHovered]);

	return (
		<div
			className={`absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden duration-100 transition-opacity ${
				isHovered ? "opacity-100" : "opacity-0"
			}`}
		>
			<div
				className="absolute -inset-[150%]"
				style={{
					background: `radial-gradient(
                        circle at 
                        ${50 + (isHovered ? rotation.y : lastRotation.current.y) * 3}% 
                        ${50 - (isHovered ? rotation.x : lastRotation.current.x) * 3}%, 
                        rgba(255, 255, 255, 0.2) 0%, 
                        transparent 50%
                    )`,
				}}
			/>
		</div>
	);
}