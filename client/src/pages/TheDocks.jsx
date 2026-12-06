import { useEffect, useState } from "react";
import "./Scenes.css";
import CharacterFigure from "./CharacterFigure"; 
import SamuelAdams from "../assets/samuel-adams.png";
import DocksBackground from "../assets/docks.jpg";

const TYPING_SPEED_MS = 18;

function TheDocks({ character, onBack, onContinue }) {
    const [conversationStep, setConversationStep] = useState(0);
    const [firstChoice, setFirstChoice] = useState(null);
    const [visibleChars, setVisibleChars] = useState(0);

    const conversation = [
        {
            speaker: "Samuel Adams",
            message:
                "Keep your voice low, friend! The British guards are watching the harbor closely tonight.",
            choices: [
                "Are we hidng from them?",
                "What are you doing?",
            ],
        },
        {
            speaker: "Samuel Adams",
            message:
                firstChoice === 0
                    ? "Yes- since they won't undo the laws, we are taking a stand tonight! We just have to wait for the right time to act. Tonight, we are boarding those ships and dumping all the tea into the harbor so nobody has to pay that unfair tax!"
                    : "We boycotted the tea and refused to buy it, but the King's governor won't let the ships leave until the tax is paid! So tonight, we have a plan to stop this madness! We are going to dump all of the tea into the harbor to show them that we will not be paying this unfair tax!",
            choices: [
                "That sounds like fun- can I help?",
                "Won't the King be super mad?",
            ],
        },
        {
            speaker: "Samuel Adams",
            message:
                firstChoice === 0
                ? "We can always use another set of hands! Let's go!"
                : "He might try to pass some more harsh laws to punish us, but we have to stand up for what's right! Help us throw the tea overboard!",
            choices: [],
        },
    ];

    const currentDialogue = conversation[conversationStep];
    const fullMessage = currentDialogue.message;
    const isTyping = visibleChars < fullMessage.length;
    const isFinalStep = currentDialogue.choices.length === 0;

    useEffect(() => {
        if (!isTyping) return;

        const timer = setTimeout(() => {
            setVisibleChars((count) => count + 1);
        }, TYPING_SPEED_MS);

        return () => clearTimeout(timer);
    }, [visibleChars, isTyping]);

    function skipTyping() {
        setVisibleChars(fullMessage.length);
    }

    function handleChoice(index) {
        setFirstChoice(index);

        if (conversationStep < 2) {
            setConversationStep(conversationStep + 1);
            setVisibleChars(0);
        }
    }

    function restartConversation() {
        setConversationStep(0);
        setFirstChoice(null);
        setVisibleChars(0);
    }

    return (
        <section className="scene-page">

            <button
                type="button"
                className="back-button"
                onClick={onBack}
            >
                Back to World Selection
            </button>

            <div
                className="scene-background"
                style={{ backgroundImage: `url(${DocksBackground})` }}
            >
                <div className="scene-npc">
                    <img src={SamuelAdams} alt="Patience Wright" />
                </div>

                <div className="scene-dialogue">
                    <div className="dialogue-nameplate">{currentDialogue.speaker}</div>

                    <p className="dialogue-text">
                        <span className="sr-only">{fullMessage}</span>
                        <span aria-hidden="true">{fullMessage.slice(0, visibleChars)}</span>
                        <span aria-hidden="true" className="dialogue-ghost">
                            {fullMessage.slice(visibleChars)}
                        </span>
                    </p>

                    {isTyping && (
                        <button className="dialogue-skip" onClick={skipTyping}>
                            Skip ▶
                        </button>
                    )}

                    {!isTyping && isFinalStep && (
                        <div className="scene-clue">
                            <strong>📜 New Clue:  </strong>
                            <p>
                                
                            </p>

                            <button
                                className="scene-response-button"
                                onClick={restartConversation}
                            >
                                Talk to Samuel Adams again ↻
                            </button>

                            <button 
                                className="scene-response-button"
                                onClick={onContinue}
                            >
                                Get on the Ship!
                            </button>
                        </div>
                    )}
                </div>

                {!isTyping && !isFinalStep && (
                    <div className="player-response-options">
                        {currentDialogue.choices.map((choice, index) => (
                            <button
                                key={choice}
                                className="scene-response-button"
                                onClick={() => handleChoice(index)}
                            >
                                {choice}
                                <span>➜</span>
                            </button>
                        ))}
                    </div>
                )}

                <div className="scene-player">
                    <CharacterFigure character={character} />
                    {character?.characterName && (
                        <div className="dialogue-nameplate player-nameplate">
                            {character.characterName}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default TheDocks;