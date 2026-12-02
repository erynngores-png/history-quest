import { useEffect, useState } from "react";
import "./Scenes.css";
import CharacterFigure from "../pages/CharacterFigure"; 
import ChiefT from "../assets/chief-thayendanegea.png";
import OutpostBackground from "../assets/border-outpost.jpg";

const TYPING_SPEED_MS = 18;

function BorderOutpost({ character, onBack, onContinue }) {
    const [conversationStep, setConversationStep] = useState(0);
    const [firstChoice, setFirstChoice] = useState(null);
    const [visibleChars, setVisibleChars] = useState(0);

    const conversation = [
        {
            speaker: "Chief Thayendanegea",
            message:
                "Halt there! You are far from the city ports. Are you another colonist looking to build a farm on our land?",
            choices: [
                "No, Mayor Quincy sent me to ask about the King's new announcement.",
                "No, I'm here to learn about what's going on!",
            ],
        },
        {
            speaker: "Chief Thayendanegea",
            message:
                firstChoice === 0
                    ? "Ah, you mena the Proclamation of 1763. It was a Public announcement from King George. The King made a rule that Native Americans can keep the land west of the Appalachian Mountains. He wants to restrict colonists from moving here to stop fights over land."
                    : "Then you should know about the Proclamation of 1763. It was a public announcement from King George. The King made a rule that Native Americans can keep the land west of the Appalachian Mountains. He wants to restrict colonists from moving here to stop fights over land.",
                choices: [
                "How do the colonists feel about that rule?",
                "That sounds like it protects the Indigenous peoples' homes.",
            ],
        },
        {
            speaker: "Chief Thayendanegea",
            message:
                firstChoice === 0
                ? "They are angry! They feel trapped near the coast and they want to move west. But to us, this rule makes sense. We have lived here far longer than they have, and we deserve to keep our land."
                : "It does! We lived on this land long before any of them, and we deserve to stay here, but the colonists are angry becasue they want to move west.",
            choices: [
                "That sounds really tricky. Is that the only thing the King has done to make the colonists mad?",
                "Hmm, that seems pretty complicated. What else are the colonists mad about?",
            ],
        },
        {
            speaker: "Chief Thayendanegea",
            message: 
                firstChoice === 0 
                ? "No- the King has made some other rules that colonists don't agree with either. You should go visit Patience Wright's shop in town. She can tell you more about that."
                : "The King has made quite a few rules that the colonsists don't like. You should go talk to Patience Wright in town- she can give you some more information.",
            choices: []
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
        if (conversationStep === 0) {
            setFirstChoice(index);
        }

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
                onClick={onBack}
            >
                Back to World Selection
            </button>

            <div
                className="scene-background"
                style={{ backgroundImage: `url(${OutpostBackground})` }}
            >
                <div className="scene-npc">
                    <img src={ChiefT} alt="Chief Thayendanegea" />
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
                            <strong>📜 New Clue: </strong>
                            <p>
                                
                            </p>

                            <button
                                className="scene-response-button"
                                onClick={restartConversation}
                            >
                                Talk to Chief Thayendanegea again ↻
                            </button>

                            <button 
                                className="scene-response-button"
                                onClick={onContinue}
                            >
                                Visit Patience Wright's Shop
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

export default BorderOutpost;