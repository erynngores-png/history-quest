import { useState, useRef, useEffect } from "react";
import "./BostonHarbor.css";
import shipBackground from "../assets/boston-harbor-ship.jpg";

function BostonHarbor ({ onBack, studentId }) {
    const [selectedBox, setSelectedBox] = useState(null);
    const [score, setScore] = useState(0);
    const [answeredBoxes, setAnsweredBoxes] = useState([]);
    const [boxResults, setBoxResults] = useState({});
    const [feedback, setFeedback] = useState("");
    const progressSaved = useRef(false);
    const gameFinished = answeredBoxes.length === 10;
    const gameWon = gameFinished && score === 10;

    useEffect(() => {
        if (gameFinished && !progressSaved.current) {
            progressSaved.current = true;
            saveProgress(score);
        }
    }, [gameFinished, score]);

    const teaBoxes = [
        {id: 1, 
            question: "Why was Great Britain in debt after the French and Indian War?", 
            answers: [
                "A. They spent a lot of money fighting the war.",
                "B. They bought land from the colonists.",
                "C. They built new schools in the colonies."
            ],
            correctAnswer: "A. They spent a lot of money fighting the war."
        },
        {id: 2, 
            question: "How did Parliament try to pay Britain's debt?", 
            answers: [
                "A. By asking France for money.",
                "B. By passing new taxes on the colonists.",
                "C. By closing the ports."
            ],
            correctAnswer: "B. By passing new taxes on the colonists."
        },
        {id: 3, 
            question: "What did the Proclamation of 1763 restrict colonists from doing?", 
            answers: [
                "A. Moving west of the Appalachian Mountains.",
                "B. Traveling to Boston.",
                "C. Buying paper products."
            ],
            correctAnswer: "A. Moving west of the Appalachian Mountains."
        },
        {id: 4, 
            question: "What did the Quartering Act require colonists to provide British soldiers?", 
            answers: [
                "A. Weapons and uniforms",
                "B. Money for their families",
                "C. Food, rides, and a place to sleep"
            ],
            correctAnswer: "C. Food, rides, and a place to sleep"
        },
        {id: 5, 
            question: "What did the Stamp Act tax?",
            answers: [
                "A. Stamps",
                "B. Paper products like newspapers and legal documents",
                "C. Food and clothing"
            ],
            correctAnswer: "B. Paper products like newspapers and legal documents"
        },
        {id: 6, 
            question: "Which item did the Townshend Acts tax?",
            answers: [
                "A. Bread",
                "B. Tea",
                "C. Paper"
            ],
            correctAnswer: "B. Tea"
        },
        {id: 7, 
            question: "What does taxation without representation mean?", 
            answers: [
                "A. Paying taxes without having elected representatives to vote on the laws",
                "B. Refusing to pay for anything",
                "C. Paying taxes only when you vote"
            ],
            correctAnswer: "A. Paying taxes without having elected representatives to vote on the laws"
        },
        {id: 8, 
            question: "What is a boycott?", 
            answers: [
                "A. Refusing to buy or do something to protest for change",
                "B. Asking government officials for permission to do something",
                "C. Moving to another country"
            ],
            correctAnswer: "A. Refusing to buy or do something to protest for change"
        },
        {id: 9, 
            question: "What did the colonial delegates ask Parliament to do?", 
            answers: [
                "A. Raise taxes",
                "B. Send more soldiers",
                "C. Repeal, or undo, the laws"
            ],
            correctAnswer: "C. Repeal, or undo, the laws"
        },
        {id: 10, 
            question: "Why might some Native Americans have agreed with the British instead of with the colonists?", 
            answers: [
                "A. Because they were making money from the taxes.",
                "B. Because they believed that the British would protect their land.",
                "C. Because they wanted the colonists to move further west."
            ],
            correctAnswer: "B. Because they believed that the British would protect their land."
        }
    ];

async function saveProgress(finalScore) {
    try {
        
        console.log("FINAL SCORE BEING SAVED:", finalScore)
        console.log("Student ID being sent:", studentId);
        const response = await fetch("http://localhost:3000/api/progress/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                studentId: sessionStorage.getItem("studentId"),
                score: finalScore
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Progress save failed:", data.message);
        } else {
            console.log("Progress saved:", data);
        }
    } catch (error) {
        console.error("Unable to save progress:", error);
    } 
}

function handleRestart() {
    setSelectedBox(null);
    setScore(0);
    setAnsweredBoxes([]);
    setBoxResults({});
    setFeedback("");
    progressSaved.current = false;
}

function handleAnswer(boxId, answer) {
    if (answeredBoxes.includes(boxId)) {
        return;
    }

    const box = teaBoxes.find((box) => box.id === boxId);
    const isCorrect = answer === box.correctAnswer;

    if (isCorrect) {
        setScore((currentScore) => currentScore + 1);
        setFeedback("Correct! The tea has been thrown overboard!");
        setBoxResults((previous) => ({
            ...previous,
            [boxId]: "correct"
        }));
    } else {
        setFeedback("Not quite! The tea box fell back onto the deck.");
        setBoxResults((previous) => ({
            ...previous,
            [boxId]: "incorrect"
        }));
    }

    setAnsweredBoxes((previous) => [...previous, boxId]);
    setSelectedBox(null);
}

    return (
        <section
            className="boston-harbor-scene"
            style={{ backgroundImage: `url(${shipBackground})`}}
        >
            <button className="return-home-button" onClick={onBack}>
                Return to Town Square
            </button>
            <h1>Boston Harbor</h1>
            <p>Click each box to answer a history question. Get all of the questions correct to help the colonists!</p>
            <p className="game-score">Current score: {score}/10</p>
            {feedback && <p className="game-feedback">{feedback}</p>}
            <p className="game-progress">Questions completed: {answeredBoxes.length}/10</p>

            <div className="tea-box-container">
                {teaBoxes.map((box) => (
                    <button
                        key={box.id}
                        className={`tea-box ${boxResults[box.id] || ""}`}
                        onClick={() => {
                            if (!answeredBoxes.includes(box.id)) {
                                setFeedback("");
                                setSelectedBox(box.id);
                            }
                        }}
                    >
                        {answeredBoxes.includes(box.id) ? "Completed" : `Tea Box ${box.id}`}
                    </button>
                ))}
            </div>

            {selectedBox !== null && (
                <div className="question-container">
                    <h2>
                        {teaBoxes.find((box) => box.id === selectedBox).question}
                    </h2>

                    {teaBoxes.find((box) => box.id === selectedBox).answers.map((answer) => (
                        <button key={answer}
                            onClick={() => handleAnswer(selectedBox, answer)}
                        >
                            {answer}
                        </button>
                    ))}
                </div>
            )}

            {gameFinished && (
                <div className="ending-overlay">
                    <div className="ending-popup">
                        {gameWon ? (
                            <>
                                <h2>Victory!</h2>
                                <p>You did it! You helped the colonists throw the tea into the Boston Harbor before the British officers could stop you!</p>
                                <p>Your score: {score}/10</p>
                                <button disabled>
                                    Continue to the Next Act (Coming Soon)
                                </button>
                            </>
                        ) : (
                            <>
                                <h2>Oh no!</h2>
                                <p>The British Officers caught you! You didn't throw enough tea overboard.</p>
                                <p>Your score: {score}/10</p>
                                <p>Review the history scenes and try again!</p>
                                <button onClick={onBack}>
                                    Return to Town Square
                                </button>
                                <button onClick={handleRestart}>
                                    Try Again
                                </button>
                            </>
                        )}

                    </div>
                </div>
            )}
        </section>
    )
}

export default BostonHarbor; 