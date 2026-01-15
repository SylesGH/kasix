import { GameData } from "./CardTypes";
import CardBackground from "./CardBackground";
import CardShine from "./CardShine";

interface CardBackProps {
	game: GameData;
	isFlipped: boolean;
	rotation: { x: number; y: number };
	isHovered: boolean;
}

export default function CardBack({
	game,
	isFlipped,
	rotation,
	isHovered,
}: CardBackProps) {
	return (
		<div
			className="absolute w-full h-full rounded-2xl overflow-hidden backface-hidden"
			style={{
				backfaceVisibility: "hidden",
				transform: "rotateY(180deg)",
			}}
		>
			<div
				className={`absolute inset-0 transition-opacity duration-300 ${
					!isFlipped ? "opacity-0" : "opacity-100"
				}`}
			>
				<CardShine
					rotation={{ x: -rotation.x, y: -rotation.y }}
					isHovered={isHovered}
				/>
			</div>
			<div className="h-full w-full p-2 rounded-2xl border-3 relative z-30 text-2xl text-neutral-100 border-neutral-100/30 flex flex-col items-center justify-between backface-hidden">
				<h1
					className={`duration-150 delay-100 text-center px-2 ${
						!isFlipped ? "opacity-0" : "opacity-100"
					}`}
				>
					{game.data.music_name}
				</h1>
				<h1
					className={`duration-150 delay-100 ${
						!isFlipped ? "opacity-0" : "opacity-100"
					} text-7xl font-semibold text-shadow-md text-shadow-neutral-100`}
				>
					{game.data.music_year}
				</h1>
				<h1
					className={`duration-150 delay-100 ${
						!isFlipped ? "opacity-0" : "opacity-100"
					}`}
				>
					{game.data.footer_back}
				</h1>
			</div>
			<CardBackground />
		</div>
	);
}
