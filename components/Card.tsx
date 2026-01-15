"use client";
import { useRef, useState, MouseEvent, useEffect } from "react";
import { GameData } from "./CardTypes";
import CardFront from "./CardFront";
import CardBack from "./CardBack";
import CardGlow from "./CardGlow";

export type { GameData };

const defaultGame: GameData = {
	info: {
		name: "Hitline",
		description: "Card game with a pinch of music",
	},
	data: {
		qr: "Random bullshit",
		music_name: "alone x hoodtrap",
        music_artist: "floorage, hakeemos",
		music_year: "2025",
		footer_front: "Game Card",
		footer_back: "Syles",
	},
};

interface CardProps {
	game?: GameData;
	tiltIntensity?: number;
	scaleOnHover?: number;
	enableGlow?: boolean;
	enableFlip?: boolean;
	flipTimeout?: number;
	resetOnLeave?: boolean;
	className?: string;
}

export default function Card({
	game = defaultGame,
	tiltIntensity = 15,
	scaleOnHover = 1.05,
	enableGlow = true,
	enableFlip = true,
	flipTimeout = 1000,
	resetOnLeave = true,
	className = "",
}: CardProps) {
	const cardRef = useRef<HTMLDivElement>(null);
	const [rotation, setRotation] = useState({ x: 0, y: 0 });
	const [isHovered, setIsHovered] = useState(false);
	const [isFlipped, setIsFlipped] = useState(false);
	const flipTimeoutRef = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		return () => {
			if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
		};
	}, []);

	const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
		if (!cardRef.current) return;

		const rect = cardRef.current.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;

		const centerX = rect.width / 2;
		const centerY = rect.height / 2;

		const rotateX = ((y - centerY) / centerY) * -tiltIntensity;
		const rotateY = ((x - centerX) / centerX) * tiltIntensity;

		setRotation({ x: rotateX, y: rotateY });
		setIsHovered(true);
	};

	const handleMouseEnter = () => {
		if (flipTimeoutRef.current) {
			clearTimeout(flipTimeoutRef.current);
			flipTimeoutRef.current = null;
		}
	};

	const handleMouseLeave = () => {
		setRotation({ x: 0, y: 0 });
		setIsHovered(false);
		if (enableFlip && resetOnLeave) {
			flipTimeoutRef.current = setTimeout(() => {
				setIsFlipped(false);
			}, flipTimeout);
		}
	};

	return (
		<div
			ref={cardRef}
			onMouseEnter={handleMouseEnter}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			onClick={() => enableFlip && setIsFlipped(!isFlipped)}
			className={`group relative aspect-3/4 w-72 flex items-center justify-center select-none cursor-pointer hover:z-10 ${className}`}
		>
			{/* BACKGROUND GLOW */}
			{enableGlow && <CardGlow />}
			{/* TRANSFORM WRAPPER */}
			<div
				style={{
					transform: `perspective(1000px) rotateX(${
						rotation.x
					}deg) rotateY(${rotation.y}deg) scale3d(${
						isHovered ? scaleOnHover : 1
					}, ${isHovered ? scaleOnHover : 1}, 1)`,
					transition: "transform 200ms ease-out",
				}}
				className="w-full h-full relative"
			>
				{/* BACKGROUND GLOW */}
				{enableGlow && <CardGlow className="-z-10" />}
				{/* FLIP WRAPPER */}
				<div
					className="w-full h-full relative transition-all duration-500"
					style={{
						transformStyle: "preserve-3d",
						transform: isFlipped
							? "rotateY(180deg)"
							: "rotateY(0deg)",
					}}
				>
					{/* FRONT FACE */}
					<CardFront
						game={game}
						isFlipped={isFlipped}
						rotation={rotation}
						isHovered={isHovered}
					/>
					{/* BACK FACE */}
					<CardBack
						game={game}
						isFlipped={isFlipped}
						rotation={rotation}
						isHovered={isHovered}
					/>
				</div>
			</div>
		</div>
	);
}
