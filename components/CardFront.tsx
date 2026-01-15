import { GameData } from "./CardTypes";
import CardBackground from "./CardBackground";
import CardShine from "./CardShine";
import { useQRCode } from "next-qrcode";

interface CardFrontProps {
	game: GameData;
	isFlipped: boolean;
	rotation: { x: number; y: number };
	isHovered: boolean;
}

export default function CardFront({
	game,
	isFlipped,
	rotation,
	isHovered,
}: CardFrontProps) {
	const { Canvas } = useQRCode();

	return (
		<div className="absolute w-full h-full rounded-2xl overflow-hidden backface-hidden">
			<div
				className={`absolute inset-0 transition-opacity duration-300 ${
					isFlipped ? "opacity-0" : "opacity-100"
				}`}
			>
				<CardShine
					rotation={{ x: -rotation.x, y: -rotation.y }}
					isHovered={isHovered}
				/>
			</div>
			<div className="h-full w-full flex flex-col items-center justify-between text-2xl text-neutral-100 p-2 rounded-2xl border-3 border-neutral-100/30 backface-hidden relative z-30">
				<h1
					className={`duration-150 delay-100 ${
						isFlipped && "opacity-0"
					}`}
				>
					{game.info.name}
				</h1>
				<div
					className={`duration-150 delay-100 ${
						isFlipped && "opacity-0"
					} text-3xl font-semibold rounded-lg overflow-hidden mix-blend-overlay`}
				>
					<Canvas
						text={game.data.qr}
						options={{
							errorCorrectionLevel: "M",
							margin: 0,
							scale: 4,
							width: 200,
							color: {
								dark: "#000000BB",
								light: "#FFFFFF00",
							},
						}}
					/>
				</div>
				<h1
					className={`duration-150 delay-100 ${
						isFlipped && "opacity-0"
					}`}
				>
					{game.data.footer_front}
				</h1>
			</div>
			<CardBackground />
		</div>
	);
}
