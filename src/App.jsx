
import { useState, useEffect } from "react";
import {
  Heart,
  Sparkles,
  Flower2,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  Check,
  Printer,
  RotateCcw,
  Star,
  CalendarDays,
  Target,
  BookHeart,
  Sun,
  Moon,
  Leaf,
  PartyPopper,
} from "lucide-react";
import "./App.css";

const initialData = {
  name: "",
  bucketList: [
    { id: 1, text: "Travel somewhere new", done: false },
    { id: 2, text: "Read 12 books", done: false },
    { id: 3, text: "Learn a new skill", done: false },
    { id: 4, text: "Have a solo date", done: false },
    { id: 5, text: "Save my first big milestone", done: false },
  ],
  goals: ["", "", "", "", ""],
  habits: [
    { name: "Read every day", days: Array(30).fill(false) },
    { name: "Drink enough water", days: Array(30).fill(false) },
    { name: "Exercise", days: Array(30).fill(false) },
    { name: "Study / Learn", days: Array(30).fill(false) },
  ],
  reset: [
    "Clean my room",
    "Organize my finances",
    "Declutter my phone",
    "Review my goals",
    "Plan the month",
    "Take care of myself",
    "Reconnect with someone",
    "Try something new",
  ],
  resetDone: [],
  futureLetter: "",
  vision: ["", "", "", "", "", ""],
};

const sections = [
  { id: "bucket", title: "Bucket List", icon: Star },
  { id: "vision", title: "Vision Board", icon: Sparkles },
  { id: "goals", title: "Big Goals", icon: Target },
  { id: "habits", title: "Habit Tracker", icon: CalendarDays },
  { id: "reset", title: "Monthly Reset", icon: Leaf },
  { id: "letter", title: "Future Me", icon: BookHeart },
];

function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("life-kit-2027");
      return saved ? { ...initialData, ...JSON.parse(saved) } : initialData;
    } catch {
      return initialData;
    }
  });

  const [page, setPage] = useState("welcome");
  const [newItem, setNewItem] = useState("");
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    localStorage.setItem("life-kit-2027", JSON.stringify(data));
  }, [data]);

  const update = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const completedTasks =
    data.bucketList.filter((item) => item.done).length;

  const totalTasks = data.bucketList.length;

  const progress =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const addBucketItem = () => {
    if (!newItem.trim()) return;

    update("bucketList", [
      ...data.bucketList,
      {
        id: Date.now(),
        text: newItem.trim(),
        done: false,
      },
    ]);

    setNewItem("");
  };

  const toggleBucketItem = (id) => {
    update(
      "bucketList",
      data.bucketList.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const removeBucketItem = (id) => {
    update(
      "bucketList",
      data.bucketList.filter((item) => item.id !== id)
    );
  };

  const toggleHabit = (habitIndex, dayIndex) => {
    const updated = [...data.habits];
    const days = [...updated[habitIndex].days];

    days[dayIndex] = !days[dayIndex];
    updated[habitIndex] = {
      ...updated[habitIndex],
      days,
    };

    update("habits", updated);
  };

  const addHabit = () => {
    if (!newHabit.trim()) return;

    update("habits", [
      ...data.habits,
      {
        name: newHabit.trim(),
        days: Array(30).fill(false),
      },
    ]);

    setNewHabit("");
  };

  const toggleReset = (item) => {
    const updated = data.resetDone.includes(item)
      ? data.resetDone.filter((x) => x !== item)
      : [...data.resetDone, item];

    update("resetDone", updated);
  };

  const nextPage = () => {
    const index = sections.findIndex((s) => s.id === page);
    if (index < sections.length - 1) {
      setPage(sections[index + 1].id);
    }
  };

  const previousPage = () => {
    const index = sections.findIndex((s) => s.id === page);

    if (index > 0) {
      setPage(sections[index - 1].id);
    } else {
      setPage("welcome");
    }
  };

  const currentIndex = sections.findIndex((s) => s.id === page);

  const resetAll = () => {
    if (window.confirm("Are you sure you want to reset your Life Kit?")) {
      setData(initialData);
      setPage("welcome");
    }
  };

  const printKit = () => {
    window.print();
  };

  const renderWelcome = () => (
    <div className="welcome-page">
      <div className="welcome-decoration decoration-one">✿</div>
      <div className="welcome-decoration decoration-two">♡</div>
      <div className="welcome-decoration decoration-three">✧</div>

      <div className="welcome-content">
        <span className="eyebrow">
          <Sparkles size={15} /> YOUR LITTLE 2027 RESET
        </span>

        <p className="welcome-small">a new year, a new chapter</p>

        <h1>
          Make room
          <br />
          for <span>everything</span>
          <br />
          you dream of.
        </h1>

        <p className="welcome-description">
          A little space to dream bigger, set intentions,
          build habits and make 2027 yours.
        </p>

        <div className="name-input">
          <Heart size={17} />
          <input
            type="text"
            placeholder="What should we call you?"
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>

        <button
          className="primary-button"
          onClick={() => setPage("bucket")}
        >
          Start my 2027 <ArrowRight size={18} />
        </button>

        <p className="welcome-footer">
          made with love, just for you ♡
        </p>
      </div>

      <div className="welcome-bottom">
        <span>2027</span>
        <span>THE YEAR OF LITTLE BIG THINGS</span>
      </div>
    </div>
  );

  const renderBucket = () => (
    <div className="section-content">
      <div className="section-heading">
        <span className="eyebrow">01 / DREAM A LITTLE</span>
        <h1>My 2027 Bucket List <span>♡</span></h1>
        <p>
          Thirty little adventures, big dreams and things
          you want to experience this year.
        </p>
      </div>

      <div className="progress-card">
        <div>
          <span className="card-label">YOUR LITTLE ADVENTURES</span>
          <h2>{completedTasks} / {totalTasks} completed</h2>
        </div>
        <div className="progress-circle">
          {progress}%
        </div>
      </div>

      <div className="bucket-list">
        {data.bucketList.map((item, index) => (
          <div className="bucket-item" key={item.id}>
            <button
              className={`custom-checkbox ${item.done ? "checked" : ""}`}
              onClick={() => toggleBucketItem(item.id)}
              aria-label="Toggle bucket list item"
            >
              {item.done && <Check size={15} />}
            </button>

            <span className={item.done ? "item-done" : ""}>
              {item.text}
            </span>

            <span className="item-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <button
              className="delete-button"
              onClick={() => removeBucketItem(item.id)}
              aria-label="Delete item"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      <div className="add-item">
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addBucketItem()}
          placeholder="Add a little dream..."
        />
        <button onClick={addBucketItem}>
          <Plus size={18} /> Add
        </button>
      </div>

      <p className="little-note">
        ✿ There is no deadline for becoming your best self.
      </p>
    </div>
  );

  const renderVision = () => (
    <div className="section-content">
      <div className="section-heading">
        <span className="eyebrow">02 / DREAM IT INTO EXISTENCE</span>
        <h1>My Vision Board <span>✧</span></h1>
        <p>
          What do you want your life to look and feel like
          by the end of 2027?
        </p>
      </div>

      <div className="vision-grid">
        {[
          { title: "Career & Studies", icon: "♡", placeholder: "The things I want to achieve..." },
          { title: "Love & Relationships", icon: "♥", placeholder: "The connections I want..." },
          { title: "Health & Wellness", icon: "✿", placeholder: "How I want to feel..." },
          { title: "Money & Lifestyle", icon: "✧", placeholder: "My financial dreams..." },
          { title: "Travel & Experiences", icon: "☼", placeholder: "Places I want to visit..." },
          { title: "Personal Growth", icon: "☆", placeholder: "The person I want to become..." },
        ].map((item, index) => (
          <div className="vision-card" key={item.title}>
            <span className="vision-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <textarea
              placeholder={item.placeholder}
              value={data.vision[index]}
              onChange={(e) => {
                const updated = [...data.vision];
                updated[index] = e.target.value;
                update("vision", updated);
              }}
            />
          </div>
        ))}
      </div>

      <p className="little-note">
        ✿ Dream without making yourself feel guilty for wanting more.
      </p>
    </div>
  );

  const renderGoals = () => (
    <div className="section-content">
      <div className="section-heading">
        <span className="eyebrow">03 / MAKE IT HAPPEN</span>
        <h1>Five Big Goals <span>♡</span></h1>
        <p>
          You don't need a hundred goals. Just five things
          that truly matter to you.
        </p>
      </div>

      <div className="goals-list">
        {data.goals.map((goal, index) => (
          <div className="goal-card" key={index}>
            <span className="goal-number">
              0{index + 1}
            </span>

            <div className="goal-input-wrap">
              <label>MY GOAL {index + 1}</label>
              <input
                value={goal}
                onChange={(e) => {
                  const updated = [...data.goals];
                  updated[index] = e.target.value;
                  update("goals", updated);
                }}
                placeholder="Something wonderful I want to achieve..."
              />
            </div>

            <Star size={18} className="goal-star" />
          </div>
        ))}
      </div>

      <div className="quote-card">
        "Small steps every day lead to beautiful places."
      </div>
    </div>
  );

  const renderHabits = () => (
    <div className="section-content">
      <div className="section-heading">
        <span className="eyebrow">04 / LITTLE BY LITTLE</span>
        <h1>30-Day Habit Tracker <span>✿</span></h1>
        <p>
          Build tiny habits. Show up for yourself.
          One day at a time.
        </p>
      </div>

      <div className="habit-info">
        <Sun size={23} />
        <div>
          <strong>Progress, not perfection.</strong>
          <p>Every little checkmark counts.</p>
        </div>
      </div>

      <div className="habit-table-wrap">
        <table className="habit-table">
          <thead>
            <tr>
              <th>MY HABITS</th>
              {Array.from({ length: 30 }, (_, i) => (
                <th key={i}>{i + 1}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.habits.map((habit, habitIndex) => (
              <tr key={habitIndex}>
                <td className="habit-name">{habit.name}</td>
                {habit.days.map((done, dayIndex) => (
                  <td key={dayIndex}>
                    <button
                      className={`habit-dot ${done ? "habit-done" : ""}`}
                      onClick={() => toggleHabit(habitIndex, dayIndex)}
                      aria-label={`Toggle day ${dayIndex + 1}`}
                    >
                      {done && <Check size={11} />}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="add-item">
        <input
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addHabit()}
          placeholder="Add your own habit..."
        />
        <button onClick={addHabit}>
          <Plus size={18} /> Add
        </button>
      </div>

      <p className="little-note">
        ✿ You are allowed to start again tomorrow.
      </p>
    </div>
  );

  const renderReset = () => (
    <div className="section-content">
      <div className="section-heading">
        <span className="eyebrow">05 / A FRESH START</span>
        <h1>Monthly Reset <span>☼</span></h1>
        <p>
          A gentle reminder to pause, reflect and
          get your life together.
        </p>
      </div>

      <div className="reset-header">
        <Flower2 size={35} />
        <div>
          <h2>My monthly checklist</h2>
          <p>{data.resetDone.length} of {data.reset.length} completed</p>
        </div>
      </div>

      <div className="reset-list">
        {data.reset.map((item, index) => (
          <button
            key={item}
            className={`reset-item ${data.resetDone.includes(item) ? "reset-completed" : ""}`}
            onClick={() => toggleReset(item)}
          >
            <span className="reset-check">
              {data.resetDone.includes(item) && <Check size={15} />}
            </span>
            <span>{item}</span>
            <span className="reset-number">0{index + 1}</span>
          </button>
        ))}
      </div>

      <div className="quote-card">
        "You deserve a life that feels as good as it looks."
      </div>
    </div>
  );

  const renderLetter = () => (
    <div className="section-content">
      <div className="section-heading">
        <span className="eyebrow">06 / A LITTLE TIME CAPSULE</span>
        <h1>Dear Future Me <span>♡</span></h1>
        <p>
          Write a letter to the person you'll be
          when December 2027 arrives.
        </p>
      </div>

      <div className="letter-paper">
        <div className="letter-top">
          <Heart size={24} />
          <span>OPEN ON DECEMBER 31, 2027</span>
        </div>

        <h2>Dear December Me,</h2>

        <textarea
          value={data.futureLetter}
          onChange={(e) => update("futureLetter", e.target.value)}
          placeholder="I hope you are happy. I hope you have grown. I hope you remember how much you wanted this year to be special...

Write about your dreams, fears, promises, and everything you want your future self to remember."
        />

        <p className="letter-signature">
          With love, your January self ♡
        </p>
      </div>

      <div className="final-message">
        <PartyPopper size={28} />
        <h2>Here's to your 2027!</h2>
        <p>
          May you become someone your younger self
          would be proud of.
        </p>
        <button className="primary-button" onClick={printKit}>
          <Printer size={17} /> Print my Life Kit
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (page) {
      case "bucket": return renderBucket();
      case "vision": return renderVision();
      case "goals": return renderGoals();
      case "habits": return renderHabits();
      case "reset": return renderReset();
      case "letter": return renderLetter();
      default: return renderWelcome();
    }
  };

  return (
    <div className="app">
      {page === "welcome" ? (
        renderWelcome()
      ) : (
        <>
          <header className="navbar">
            <button className="brand" onClick={() => setPage("welcome")}>
              <Flower2 size={24} />
              <span>the 2027 life kit</span>
            </button>

            <div className="navbar-actions">
              <span className="saved-indicator">
                <Check size={13} /> Saved
              </span>
              <button className="icon-button" onClick={printKit} title="Print">
                <Printer size={18} />
              </button>
              <button className="icon-button" onClick={resetAll} title="Reset">
                <RotateCcw size={17} />
              </button>
            </div>
          </header>

          <div className="workspace">
            <aside className="sidebar">
              <div className="sidebar-intro">
                <span className="eyebrow">YOUR LITTLE CORNER</span>
                <h2>
                  {data.name ? `Hi, ${data.name}!` : "Hello, dreamer!"}
                </h2>
                <p>Let's make this year count.</p>
              </div>

              <div className="sidebar-menu">
                {sections.map((section, index) => {
                  const Icon = section.icon;

                  return (
                    <button
                      key={section.id}
                      onClick={() => setPage(section.id)}
                      className={`nav-item ${page === section.id ? "active" : ""}`}
                    >
                      <Icon size={17} />
                      <span>{section.title}</span>
                      <small>0{index + 1}</small>
                    </button>
                  );
                })}
              </div>

              <div className="sidebar-bottom">
                <div className="sidebar-flower">✿</div>
                <p>little steps, lovely things.</p>
                <span>MADE FOR YOUR 2027</span>
              </div>
            </aside>

            <main className="main-content">
              <div className="content-topline">
                <span>YOUR 2027 JOURNAL</span>
                <span>♡ MADE WITH LOVE</span>
              </div>

              {renderContent()}

              <footer className="page-footer">
                <button
                  onClick={previousPage}
                  className="secondary-button"
                >
                  <ArrowLeft size={16} /> Previous
                </button>

                <span>
                  {currentIndex + 1} / {sections.length}
                </span>

                <button
                  onClick={nextPage}
                  className="primary-button"
                  disabled={currentIndex === sections.length - 1}
                >
                  Next <ArrowRight size={16} />
                </button>
              </footer>
            </main>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
