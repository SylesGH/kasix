import Card from "@/components/Card";
import { CardData } from "@/components/CardTypes";

var data: CardData[] = [
	{
		qr: "http://192.168.56.1:3000/",
		music_name: "Sugar, Sugar",
		music_artist: "The Archies",
		music_year: "1969",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "Creep",
		music_artist: "Radiohead",
		music_year: "1992",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "How Deep Is Your Love",
		music_artist: "Bee Gees",
		music_year: "1977",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "Toxic",
		music_artist: "Britney Spears",
		music_year: "2003",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "Bohemian Rhapsody",
		music_artist: "Queen",
		music_year: "1975",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "Till Forever Falls Apart",
		music_artist: "Ashe, FINNEAS",
		music_year: "2021",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "I'm Still Standing",
		music_artist: "Elton John",
		music_year: "1983",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "In The End",
		music_artist: "Linkin Park",
		music_year: "2000",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "Hayloft",
		music_artist: "Mother Mother",
		music_year: "2008",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
	{
		qr: "QR",
		music_name: "Master of Puppets",
		music_artist: "Metallica",
		music_year: "1986",
		footer_front: "ㅤ",
		footer_back: "ㅤ",
	},
];

export default function Home() {
	return (
		<div className="min-h-screen w-full flex items-center flex-wrap justify-center gap-10 p-10 bg-neutral-950">
			{data.map((item, index) => (
				<Card
					key={index}
					resetOnLeave={false}
					game={{
						info: {
							name: "Hitline",
							description: "Card game with a pinch of music",
						},
						data: item,
					}}
				/>
			))}
		</div>
	);
}
