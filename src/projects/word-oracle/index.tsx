import { useState } from "react";
import { Link } from "react-router";
import ArrowBack from "@mui/icons-material/ArrowBack";
import Lock from "@mui/icons-material/LockOutlined";
import Unlock from "@mui/icons-material/LockOpenOutlined";
import History from "@mui/icons-material/History";
import Dice from "@mui/icons-material/CasinoOutlined";
import { adjectives, adverbs, nouns, verbs, vocabulary } from "./vocabulary";
import "./oracle.css";

const modes = ["Action", "Description", "Free Association"] as const;
type Mode = typeof modes[number];
type Settings = { mode: Mode; count: number; abstract: boolean };
type Card = { label: string; word: string; locked: boolean };

function slots({ mode, count, abstract }: Settings) {
	const adjective = { label: "Adjective", pool: adjectives };
	const noun = { label: "Noun", pool: nouns };
	switch (mode) {
		case "Action": return [{ label: "Verb", pool: verbs }, noun];
		case "Description": return abstract
			? [{ label: "Adverb", pool: adverbs }, adjective]
			: [adjective, noun];
		case "Free Association":
			return Array.from({ length: count }, (_, i) => ({ label: "Word " + (i + 1), pool: vocabulary }));
	}
}

function draw(settings: Settings, previous: Card[] = []): Card[] {
	const used = new Set(previous.map(card => card.word));
	return slots(settings).map(({ label, pool }, index) => {
		const card = previous[index];
		if (card?.locked) return card;
		const choices = pool.filter(word => !used.has(word));
		const word = choices[Math.floor(Math.random() * choices.length)];
		if (!word) throw new Error("No available words for " + label);
		used.add(word);
		return { label, word, locked: false };
	});
}

function Emblem({ index }: { index: number }) {
	return <svg className="oracle-emblem" viewBox="-40 -40 80 80" fill="none" stroke="currentColor">
		{Array.from({ length: 32 }, (_, i) => (
			<path key={i} transform={`rotate(${i * 11.25})`} d={`M0 -22 V-${i % 2 ? 26 : i % 4 ? 31 : 37}`} />
		))}
		{index % 2 === 0 ? <>
			<circle r="18" />
			<circle r="14.5" strokeDasharray="1 3" />
			<circle r="10" fill="currentColor" />
		</> : <>
			<path d="M6 -18 A19 19 0 1 0 16 10 A17 17 0 0 1 6 -18Z" fill="currentColor" />
			<path d="M10 -13 Q10 -5 16 -5 Q10 -5 10 3 Q10 -5 4 -5 Q10 -5 10 -13Z" fill="currentColor" />
		</>}
	</svg>;
}

const initial: Settings = { mode: "Action", count: 2, abstract: false };

export default function WordOracle() {
	const [settings, setSettings] = useState(initial);
	const [cards, setCards] = useState(() => draw(initial));
	const [history, setHistory] = useState<Card[][]>([]);
	const allLocked = cards.every(card => card.locked);

	function generate(next: Settings, previous: Card[]) {
		setHistory([cards, ...history].slice(0, 10));
		setSettings(next);
		setCards(draw(next, previous));
	}

	return <main className="oracle">
		<Link to="/"><ArrowBack fontSize="small" /> Playground</Link>
		<section>
			<div className="oracle-kicker">Solo RPG prompts</div>
			<h1>Word Oracle</h1>
			<div className="oracle-tabs">
				{modes.map(mode => <button key={mode} aria-pressed={settings.mode === mode}
					onClick={() => settings.mode !== mode && generate({ ...settings, mode }, [])}>
					{mode}
				</button>)}
			</div>
			{settings.mode === "Description" && <select value={settings.abstract ? "abstract" : "subject"}
				onChange={event => generate({ ...settings, abstract: event.target.value === "abstract" }, [])}>
				<option value="subject">Adjective + noun</option>
				<option value="abstract">Adverb + adjective</option>
			</select>}
			{settings.mode === "Free Association" && <select value={settings.count}
				onChange={event => {
					const count = Number(event.target.value);
					generate({ ...settings, count }, cards.slice(0, count));
				}}>
				{[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} {n === 1 ? "word" : "words"}</option>)}
			</select>}
			<div className="oracle-cards" data-count={cards.length}>
				{cards.map(({ word, label, locked }, index) => (
					<button key={index} aria-pressed={locked} title={(locked ? "Unlock " : "Lock ") + word}
						onClick={() => setCards(cards.map((card, i) => i === index ? { ...card, locked: !locked } : card))}>
						<Emblem index={index} />
						<small>{label}</small>
						<strong style={{ fontSize: `min(42px, ${Math.min(14, 168 / word.length)}cqi)` }}>{word}</strong>
						<span>{locked ? <><Lock /> Locked</> : <><Unlock /> Lock</>}</span>
					</button>
				))}
			</div>
			<button className="oracle-draw" disabled={allLocked} onClick={() => generate(settings, cards)}>
				<Dice /> Generate
			</button>
			<p>{allLocked ? "Unlock a word to generate again." : "Lock a word to keep it on the next roll."}</p>
			{history.length > 0 && <div className="oracle-history">
				<h2><History /> Recent prompts</h2>
				{history.map((roll, i) => <div key={i}>{roll.map(card => card.word).join(" · ")}</div>)}
			</div>}
		</section>
	</main>;
}
