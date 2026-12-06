
import { useState, useEffect } from "react";
import "./App.css";
import welcomeImage from "./assets/history-quest-welcome.png";

import AccountChoice from "./pages/AccountChoice";
import StudentRegistration from "./pages/StudentRegistration";
import StudentLoginForm from "./pages/StudentLoginForm";
import StudentRegisterForm from "./pages/StudentRegisterForm";
import TeacherRegistration from "./pages/TeacherRegistration";
import TeacherRegisterForm from "./pages/TeacherRegisterForm";
import TeacherLoginForm from "./pages/TeacherLoginForm";
import WorldSelection from "./pages/WorldSelection";
import CharacterCreator from "./pages/CharacterCreator";
import TownSquare from "./pages/TownSquare";
import BorderOutpost from "./pages/BorderOutpost";
import PatienceWrightShop from "./pages/PatienceWrightShop";
import TheDocks from "./pages/TheDocks";
import BostonHarbor from "./pages/BostonHarbor";
import TeacherDashboard from "./pages/TeacherDashboard";

function App() {
  const [started, setStarted] = useState(() =>
    sessionStorage.getItem("started") === "true"
  );
  const [selectedWorld, setSelectedWorld] = useState(() => {
    const savedWorld = sessionStorage.getItem("selectedWorld");
    return savedWorld ? JSON.parse(savedWorld) : null;
  });
  const [character, setCharacter] = useState(() => {
    const savedCharacter = sessionStorage.getItem("character");
    return savedCharacter ? JSON.parse(savedCharacter) : null;
  });
  const [selectedRole, setSelectedRole] = useState(() =>
    sessionStorage.getItem("selectedRole") || null
  );
  const [gameScreen, setGameScreen] = useState(() =>
    sessionStorage.getItem("gameScreen") || "character");

  const [studentId, setStudentId] = useState(() => 
    sessionStorage.getItem("studentId") || null
  );

  const [teacherId, setTeacherId] = useState(() => 
    sessionStorage.getItem("teacherId") || null
  );

  useEffect(() => {
    sessionStorage.setItem("gameScreen", gameScreen);
  }, [gameScreen]);

  useEffect(() => {
    sessionStorage.setItem("started", started);
  }, [started]);

  useEffect(() => {
    sessionStorage.setItem("character", JSON.stringify(character));
  }, [character]);

  useEffect(() => {
    sessionStorage.setItem("selectedRole", selectedRole || "");
  }, [selectedRole]);

  useEffect(() => {
    sessionStorage.setItem("selectedWorld", JSON.stringify(selectedWorld));
  }, [selectedWorld]);

  const [teacherClassCode, setTeacherClassCode] = useState("");

  const [studentAction, setStudentAction] = useState(() => 
  sessionStorage.getItem("studentAction") || null
);
  const [teacherAction, setTeacherAction] = useState(null);

  const [studentLoggedIn, setStudentLoggedIn] = useState(() =>
    sessionStorage.getItem("studentLoggedIn") === "true"
  );

  const [teacherLoggedIn, setTeacherLoggedIn] = useState(false);

  useEffect(() => {
    sessionStorage.setItem("studentLoggedIn", studentLoggedIn);
  }, [studentLoggedIn]);

    useEffect(() => {
    sessionStorage.setItem("studentAction", studentAction || "");
  }, [studentAction]);

  function resetGame() {
    sessionStorage.clear();
    setStarted(false);
    setSelectedWorld(null);
    setCharacter(null);
    setSelectedRole(null);
    setStudentAction(null);
    setTeacherAction(null);
    setStudentLoggedIn(false);
    setTeacherLoggedIn(false);
  }

  return (
    <main className="game">

      {!started ? (

        <section className="intro-page">
          <div
            className="intro-art"
            style={{ backgroundImage: `url(${welcomeImage})` }}
          >
            <div className="intro-card">
              <h1>History Quest</h1>
              <h2>Explore the American Revolution</h2>

              <button
                className="begin-button"
                onClick={() => setStarted(true)}
              >
                Begin Your Adventure <span>→</span>
              </button>
            </div>
          </div>
        </section>

      ) : selectedRole === null ? (

        <AccountChoice
          onSelectedRole={(roleId) => {
            setSelectedRole(roleId);
          }}
        />

      ) : selectedRole === "student" && studentAction === null ? (

        <StudentRegistration
          onChooseAction={(actionId) => {
            setStudentAction(actionId);
          }}
          onBack={() => {
            setStudentAction(null);
            setSelectedRole(null);
          }}
        />

      ) : selectedRole === "student" && studentAction === "login" ? (

        <StudentLoginForm
          onLogin={(loginInfo) => {
            console.log(loginInfo);
            sessionStorage.setItem("studentId", loginInfo.id);
            setStudentId(loginInfo.id);
            setStudentLoggedIn(true);
            setStudentAction("complete");
          }}
        />

      ) : selectedRole === "student" && studentAction === "register" ? (

        <StudentRegisterForm
          onRegister={(loginInfo) => {
            sessionStorage.setItem("studentId", loginInfo.id);
            setStudentId(loginInfo.id);
            setStudentLoggedIn(true);
            setStudentAction("complete");
          }} 
        />

      ) : selectedRole === "teacher" && teacherAction === null ? (

        <TeacherRegistration
          onChooseAction={(actionId) => {
            setTeacherAction(actionId);
          }}
          onBack={() => {
            setSelectedRole(null);
            setTeacherAction(null);
          }}
        />

      ) : selectedRole === "teacher" && teacherAction === "login" ? (

        <TeacherLoginForm
          onLogin={(data) => {
            console.log(data);
            sessionStorage.setItem("teacherId", data.id);
            setTeacherId(data.id);
            setTeacherClassCode(data.teacherClassCode);
            setTeacherLoggedIn(true);
            setTeacherAction("complete");
          }}
        />

      ) : selectedRole === "teacher" && teacherAction === "register" ? (

        <TeacherRegisterForm
          onRegister={(classCode) => {
            setTeacherClassCode(classCode);
            setTeacherLoggedIn(true);
            setTeacherAction("complete");
          }}
        />

      ) : selectedRole === "student" && studentLoggedIn ? (

        gameScreen === "character" ? (

          <CharacterCreator
            onComplete={(newCharacter) => {
              setCharacter(newCharacter);
              setGameScreen("world");
            }}
            onBack={() => {
              resetGame();
            }}
          />

        ) : gameScreen === "world" ? (

          <WorldSelection
            onSelectWorld={(worldId) => {
              setSelectedWorld(worldId);
              setGameScreen("town");
            }}
            onBack={() => {
              setGameScreen("character");
            }}
          />

        ) : gameScreen === "town" ? (

          <TownSquare 
            character={character}
            onBack={() => {
              setGameScreen("world");
            }}
            onContinue={() => {
              setGameScreen("border");
            }} 
            />

        ) : gameScreen === "border" ? (

          <BorderOutpost 
            character={character}
            onBack={() => {
              setGameScreen("town");
            }}
            onContinue={() => {
              setGameScreen("shop");
            }}
          />

        ) : gameScreen === "shop" ? (

          <PatienceWrightShop
            character={character}
            onBack={() => {
              setGameScreen("border");
            }}
            onContinue={() => {
              setGameScreen("docks");
            }}
          />

        ) : gameScreen === "docks" ? (

          <TheDocks 
            character={character}
            onBack={() => {
              setGameScreen("shop");
            }}
            onContinue={() => {
              setGameScreen("harbor");
            }}
          />

        ) : gameScreen === "harbor" ? (

          <BostonHarbor 
            character={character}
            studentId={studentId}
            onBack={() => {
              setGameScreen("town");
            }}
          />

        ) : null

      ) : selectedRole === "teacher" && teacherLoggedIn ? (

        <TeacherDashboard
          classCode={teacherClassCode}
          teacherId={teacherId}
          onLogout={resetGame}
        />
      
      ) : (

        <main>
          <h1>Something went wrong.</h1>

          <button
            className="back-button"
            onClick={resetGame}
          >
            Back to Welcome
          </button>
        </main>

      )}

    </main>
  );
}

export default App;
