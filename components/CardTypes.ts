export interface GameInfo {
	name: string;
	description: string;
}

export interface CardData {
	qr: string;
	music_name: string;
	music_artist: string;
	music_year: string;
	footer_front: string;
	footer_back: string;
}

export interface GameData {
	info: GameInfo;
	data: CardData;
}
