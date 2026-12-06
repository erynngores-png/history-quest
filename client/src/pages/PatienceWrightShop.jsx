import { useEffect, useState } from "react";
import "./Scenes.css";
import CharacterFigure from "../pages/CharacterFigure"; 
import Patience from "../assets/patience-wright.png";
import PatienceShop from "../assets/patience-wright-shop.jpg";

const TYPING_SPEED_MS = 18;

function PatienceWrightShop({ character, onBack, onContinue }) {
    const [conversationStep, setConversationStep] = useState(0);
    const [firstChoice, setFirstChoice] = useState(null);
    const [visibleChars, setVisibleChars] = useState(0);

    const conversation = [
        {
            speaker: "Patience Wright",
            message:
                "Welcome in! Please excuse the British soldier by the door- he's staying in my guest room whether I like it or not!",
            choices: [
                "Why is a soldier living in your house?",
                "Is that legal?",
            ],
        },
        {
            speaker: "Patience Wright",
            message:
                firstChoice === 0
                    ? "Because of the Quartering Act! Parliament passed a law making us give British soldiers food, rides and places to sleep whenever they need them."
                    : "Parliament made it a law called the Quartering Act! It forces us to give British soldiers food, rides, and a place to sleep in our homes whenever they need them.",
            choices: [
                "That's crazy! Chief Thayendanegea told me there were a few things the King has done to make the colonsists angry- what else has he done?",
                "Woah! What other laws has the King made that make people mad?",
            ],
        },
        {
            speaker: "Patience Wright",
            message:
                firstChoice === 0
                ? "He also passed the Stamp Act which makes us have to pay taxes to the British government for any paper goods like newspapers, legal documents, and playing cards. And then there's the Townsend Act, which forces us to pay taxes on tea!"
                : "The Stamp Act is another one that many of the colonists don't think is fair. It makes us have to pay taxes to the British government when we buy paper products like newspapers, legal documents, and playing cards. He also passed the Townsend Act, which forces us to pay taxes on tea.",
            choices: [
                "Are the colonists doing anything to stop these taxes?",
                "Why don't you just vote against those laws?",
            ],
        },
        {
            speaker: "Patience Wright",
            message: 
                firstChoice === 0
                ? "We chose to protest! Imagine if your teacher made a rule that you had to pay $1 every time you used a pencil, without ever asking you how you felt about that or letting your class vote. Colonists call that taxation without representation- paying taxes when nobody from our colonies gets to vote about the laws! Because of that, many people decided to boycott, or refuse to buy British tea and goods. We even sent delegates—people chosen to speak for us—to New York to ask Parliament to repeal, or undo, the laws. But they said no! Go down to the docks—Samuel Adams is organizing people right now."
                : "We don't get a say in the rules! Imagine if your teacher made a rule that you had to pay $1 every time you used a pencil, without ever asking you how you felt about that or letting your class vote. Colonists call that taxation without representation- paying taxes when nobody from our colonies gets to vote about the laws! Because of that, many people decided to boycott, or refuse to buy British tea and goods. We even sent delegates—people chosen to speak for us—to New York to ask Parliament to repeal, or undo, the laws. But they said no! Go down to the docks—Samuel Adams is organizing people right now.",
            choices: [
            ]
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

        if (conversationStep < 4) {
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
                style={{ backgroundImage: `url(${PatienceShop})` }}
            >
                <div className="scene-npc">
                    <img src={Patience} alt="Patience Wright" />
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
                                Talk to Patience Wright again ↻
                            </button>

                            <button 
                                className="scene-response-button"
                                onClick={onContinue}
                            >
                                Talk to Samuel Adams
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

export default PatienceWrightShop;